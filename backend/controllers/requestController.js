const Request = require("../models/Request");
const Donation = require("../models/Donation");
const Pickup = require("../models/Pickup");
const Notification = require("../models/Notification");
const User = require("../models/User");

// @desc   Create food request
// @route  POST /api/requests
// @access Private (Recipient)
const createRequest = async (req, res, next) => {
    try {
        const { donationId, requestedQuantity, message } = req.body;

        if (!donationId) {
            return res.status(400).json({
                success: false,
                message: "Donation ID is required."
            });
        }

        const donation = await Donation.findById(donationId).populate("donorId");
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        if (donation.status !== "available" && donation.status !== "requested") {
            return res.status(400).json({
                success: false,
                message: `This food item is currently ${donation.status} and cannot be requested.`
            });
        }

        // Prevent donor from requesting their own food
        if (donation.donorId._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "Donors cannot request their own food donation."
            });
        }

        // Check if recipient already has an active pending request for this donation
        const existingRequest = await Request.findOne({
            donationId,
            recipientId: req.user._id,
            status: "pending"
        });

        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message: "You already have a pending request for this food donation."
            });
        }

        const request = await Request.create({
            donationId,
            recipientId: req.user._id,
            donorId: donation.donorId._id,
            requestedQuantity: requestedQuantity ? Number(requestedQuantity) : donation.quantity,
            quantityUnit: donation.quantityUnit,
            message: message || "Requesting this food item for community distribution.",
            status: "pending"
        });

        // Update donation status to 'requested'
        donation.status = "requested";
        await donation.save();

        // Notify donor
        await Notification.create({
            userId: donation.donorId._id,
            title: "New Food Request",
            message: `${req.user.organizationName || req.user.name} requested "${donation.foodName}" (${request.requestedQuantity} ${request.quantityUnit}).`,
            type: "request",
            link: "/donor/requests"
        });

        res.status(201).json({
            success: true,
            message: "Food request submitted successfully! Awaiting donor approval.",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get recipient's own requests
// @route  GET /api/requests/my
// @access Private (Recipient)
const getMyRequests = async (req, res, next) => {
    try {
        const requests = await Request.find({ recipientId: req.user._id })
            .populate({
                path: "donationId",
                populate: { path: "donorId", select: "name email phone organizationName city address" }
            })
            .populate("donorId", "name email phone organizationName city address")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: requests.length,
            data: requests
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get received requests for donor's donations
// @route  GET /api/requests/received
// @access Private (Donor)
const getReceivedRequests = async (req, res, next) => {
    try {
        const requests = await Request.find({ donorId: req.user._id })
            .populate("donationId")
            .populate("recipientId", "name email phone organizationName organizationType city address isVerified")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: requests.length,
            data: requests
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Approve food request & initiate pickup
// @route  PUT /api/requests/:id/approve
// @access Private (Donor)
const approveRequest = async (req, res, next) => {
    try {
        const request = await Request.findById(req.params.id)
            .populate("donationId")
            .populate("recipientId");

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found."
            });
        }

        // Verify donor ownership
        if (
            request.donorId.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to approve this request."
            });
        }

        request.status = "approved";
        await request.save();

        // Update Donation
        const donation = await Donation.findById(request.donationId._id);
        if (donation) {
            donation.status = "approved";
            donation.claimedBy = request.recipientId._id;
            await donation.save();
        }

        // Create or initialize a Pickup entry automatically
        const pickupDate = donation.pickupStartTime || new Date(Date.now() + 2 * 60 * 60 * 1000);
        const pickup = await Pickup.create({
            donationId: donation._id,
            requestId: request._id,
            donorId: req.user._id,
            recipientId: request.recipientId._id,
            pickupDate: pickupDate,
            pickupTime: "10:00 AM - 01:00 PM",
            pickupAddress: donation.pickupAddress || req.user.address || "Donor Location",
            status: "scheduled",
            notes: "Please carry identification upon pickup."
        });

        // Notify recipient
        await Notification.create({
            userId: request.recipientId._id,
            title: "Request Approved!",
            message: `Your request for "${donation.foodName}" has been approved! Pickup scheduled.`,
            type: "approval",
            link: "/recipient/pickups"
        });

        res.status(200).json({
            success: true,
            message: "Request approved and pickup schedule created!",
            data: { request, pickup }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Reject food request
// @route  PUT /api/requests/:id/reject
// @access Private (Donor)
const rejectRequest = async (req, res, next) => {
    try {
        const { reason } = req.body;
        const request = await Request.findById(req.params.id).populate("donationId");

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found."
            });
        }

        if (
            request.donorId.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to reject this request."
            });
        }

        request.status = "rejected";
        await request.save();

        // Check if donation should be restored to available
        const otherPending = await Request.countDocuments({
            donationId: request.donationId._id,
            status: "pending"
        });

        if (otherPending === 0) {
            await Donation.findByIdAndUpdate(request.donationId._id, { status: "available" });
        }

        // Notify recipient
        await Notification.create({
            userId: request.recipientId,
            title: "Request Update",
            message: `Your request for "${request.donationId.foodName}" was not approved${reason ? `: ${reason}` : "."}`,
            type: "rejection",
            link: "/recipient/requests"
        });

        res.status(200).json({
            success: true,
            message: "Request has been rejected.",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Cancel food request
// @route  PUT /api/requests/:id/cancel
// @access Private (Recipient)
const cancelRequest = async (req, res, next) => {
    try {
        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found."
            });
        }

        if (request.recipientId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to cancel this request."
            });
        }

        request.status = "cancelled";
        await request.save();

        // Restore donation status
        await Donation.findByIdAndUpdate(request.donationId, { status: "available" });

        res.status(200).json({
            success: true,
            message: "Request cancelled successfully.",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createRequest,
    getMyRequests,
    getReceivedRequests,
    approveRequest,
    rejectRequest,
    cancelRequest
};
