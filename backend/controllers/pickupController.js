const Pickup = require("../models/Pickup");
const Donation = require("../models/Donation");
const Notification = require("../models/Notification");

// @desc   Create or customize a pickup
// @route  POST /api/pickups
// @access Private (Recipient or Donor)
const createPickup = async (req, res, next) => {
    try {
        const { donationId, pickupDate, pickupTime, pickupAddress, notes } = req.body;

        const donation = await Donation.findById(donationId);
        if (!donation) {
            return res.status(404).json({ success: false, message: "Donation not found." });
        }

        const pickup = await Pickup.create({
            donationId,
            donorId: donation.donorId,
            recipientId: req.user._id,
            pickupDate: new Date(pickupDate),
            pickupTime: pickupTime || "10:00 AM - 12:00 PM",
            pickupAddress: pickupAddress || donation.pickupAddress,
            notes: notes || "",
            status: "scheduled"
        });

        // Notify donor
        await Notification.create({
            userId: donation.donorId,
            title: "Pickup Scheduled",
            message: `Pickup scheduled for "${donation.foodName}" on ${new Date(pickupDate).toLocaleDateString()} at ${pickup.pickupTime}.`,
            type: "pickup",
            link: "/donor/pickups"
        });

        res.status(201).json({
            success: true,
            message: "Pickup scheduled successfully!",
            data: pickup
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get user's pickups (for both donor and recipient)
// @route  GET /api/pickups/my
// @access Private
const getMyPickups = async (req, res, next) => {
    try {
        const query = req.user.role === "donor" 
            ? { donorId: req.user._id }
            : { recipientId: req.user._id };

        const pickups = await Pickup.find(query)
            .populate("donationId")
            .populate("donorId", "name email phone organizationName city address")
            .populate("recipientId", "name email phone organizationName organizationType city address")
            .sort({ pickupDate: -1 });

        res.status(200).json({
            success: true,
            count: pickups.length,
            data: pickups
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get pickup by ID
// @route  GET /api/pickups/:id
// @access Private
const getPickupById = async (req, res, next) => {
    try {
        const pickup = await Pickup.findById(req.params.id)
            .populate("donationId")
            .populate("donorId", "name email phone organizationName city address")
            .populate("recipientId", "name email phone organizationName organizationType city address");

        if (!pickup) {
            return res.status(404).json({ success: false, message: "Pickup record not found." });
        }

        res.status(200).json({
            success: true,
            data: pickup
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Update pickup details
// @route  PUT /api/pickups/:id
// @access Private
const updatePickup = async (req, res, next) => {
    try {
        const { pickupDate, pickupTime, pickupAddress, notes, status } = req.body;
        const pickup = await Pickup.findById(req.params.id);

        if (!pickup) {
            return res.status(404).json({ success: false, message: "Pickup not found." });
        }

        if (pickupDate) pickup.pickupDate = new Date(pickupDate);
        if (pickupTime) pickup.pickupTime = pickupTime;
        if (pickupAddress) pickup.pickupAddress = pickupAddress;
        if (notes !== undefined) pickup.notes = notes;
        if (status) pickup.status = status;

        await pickup.save();

        res.status(200).json({
            success: true,
            message: "Pickup details updated successfully.",
            data: pickup
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Complete pickup & finish redistribution cycle
// @route  PUT /api/pickups/:id/complete
// @access Private
const completePickup = async (req, res, next) => {
    try {
        const pickup = await Pickup.findById(req.params.id).populate("donationId");

        if (!pickup) {
            return res.status(404).json({ success: false, message: "Pickup not found." });
        }

        pickup.status = "completed";
        pickup.completedAt = new Date();
        await pickup.save();

        // Update Donation status
        if (pickup.donationId) {
            await Donation.findByIdAndUpdate(pickup.donationId._id, {
                status: "completed"
            });
        }

        // Notify both parties
        const targetNotifyId = req.user._id.toString() === pickup.donorId.toString() 
            ? pickup.recipientId 
            : pickup.donorId;

        await Notification.create({
            userId: targetNotifyId,
            title: "Redistribution Completed! 🎉",
            message: `The food pickup for "${pickup.donationId?.foodName || 'Donation'}" has been completed successfully. Thank you for making an impact!`,
            type: "pickup",
            link: "/profile"
        });

        res.status(200).json({
            success: true,
            message: "Pickup completed! Food redistribution marked successful.",
            data: pickup
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createPickup,
    getMyPickups,
    getPickupById,
    updatePickup,
    completePickup
};
