const Donation = require("../models/Donation");
const Notification = require("../models/Notification");
const { calculateMatchScore } = require("../utils/matchingAlgorithm");
const path = require("path");
const fs = require("fs");

// @desc   Create new food donation
// @route  POST /api/donations
// @access Private (Donor)
const createDonation = async (req, res, next) => {
    try {
        const {
            foodName,
            foodCategory,
            description,
            quantity,
            quantityUnit,
            preparedAt,
            expiryTime,
            pickupStartTime,
            pickupEndTime,
            pickupAddress,
            city,
            latitude,
            longitude
        } = req.body;

        if (!foodName || !foodCategory || !quantity || !expiryTime || !pickupAddress) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all mandatory fields: foodName, foodCategory, quantity, expiryTime, and pickupAddress."
            });
        }

        let image = "";
        if (req.file) {
            image = `/uploads/${req.file.filename}`;
        } else if (req.body.image) {
            image = req.body.image;
        }

        const donation = await Donation.create({
            donorId: req.user._id,
            foodName: foodName.trim(),
            foodCategory,
            description: description || "",
            quantity: Number(quantity),
            quantityUnit: quantityUnit || "meals",
            preparedAt: preparedAt ? new Date(preparedAt) : new Date(),
            expiryTime: new Date(expiryTime),
            pickupStartTime: pickupStartTime ? new Date(pickupStartTime) : undefined,
            pickupEndTime: pickupEndTime ? new Date(pickupEndTime) : undefined,
            pickupAddress: pickupAddress.trim(),
            city: city || req.user.city || "Coimbatore",
            latitude: latitude ? Number(latitude) : req.user.latitude || 11.0168,
            longitude: longitude ? Number(longitude) : req.user.longitude || 76.9558,
            image,
            status: "available"
        });

        // Create in-app notification for the donor
        await Notification.create({
            userId: req.user._id,
            title: "Donation Listed",
            message: `Your donation "${donation.foodName}" (${donation.quantity} ${donation.quantityUnit}) has been listed successfully.`,
            type: "donation",
            link: `/donor/donations`
        });

        res.status(201).json({
            success: true,
            message: "Food donation published successfully!",
            data: donation
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get available donations with search, filters, sorting & matching score
// @route  GET /api/donations
// @access Public (or Private for recipient tailored match scores)
const getDonations = async (req, res, next) => {
    try {
        const {
            search,
            category,
            city,
            status,
            minQuantity,
            sortBy,
            urgentOnly
        } = req.query;

        let query = {};

        // Default to active/available unless admin/donor specifies otherwise
        if (status) {
            query.status = status;
        } else {
            query.status = { $in: ["available", "requested"] };
        }

        // Only future or non-expired unless specifically asked
        query.expiryTime = { $gt: new Date() };

        // Search in foodName, description, pickupAddress
        if (search) {
            query.$or = [
                { foodName: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { pickupAddress: { $regex: search, $options: "i" } },
                { city: { $regex: search, $options: "i" } }
            ];
        }

        // Category filter
        if (category && category !== "All") {
            query.foodCategory = category;
        }

        // City filter
        if (city && city !== "All") {
            query.city = { $regex: city, $options: "i" };
        }

        // Min quantity
        if (minQuantity) {
            query.quantity = { $gte: Number(minQuantity) };
        }

        // Urgent filter (expiring within 8 hours)
        if (urgentOnly === "true") {
            const eightHoursAhead = new Date(Date.now() + 8 * 60 * 60 * 1000);
            query.expiryTime = { $gt: new Date(), $lte: eightHoursAhead };
        }

        let sortOption = { createdAt: -1 };
        if (sortBy === "expirySoon") {
            sortOption = { expiryTime: 1 };
        } else if (sortBy === "quantityHigh") {
            sortOption = { quantity: -1 };
        } else if (sortBy === "newest") {
            sortOption = { createdAt: -1 };
        }

        const donations = await Donation.find(query)
            .populate("donorId", "name email phone organizationName donorType city isVerified")
            .sort(sortOption);

        // Recipient context for matching score
        const recipientContext = req.user && req.user.role === "recipient" ? req.user : { city: req.query.userCity || "Coimbatore" };

        // Attach matching score to each donation
        const formattedDonations = donations.map((d) => {
            const matchInfo = calculateMatchScore(d, recipientContext);
            return {
                ...d.toObject(),
                matchScore: matchInfo.score,
                matchLabel: matchInfo.label,
                matchColor: matchInfo.color,
                matchBreakdown: matchInfo.breakdown,
                distanceKm: matchInfo.distanceKm
            };
        });

        // If sorted by matchScore
        if (sortBy === "matchScore") {
            formattedDonations.sort((a, b) => b.matchScore - a.matchScore);
        }

        res.status(200).json({
            success: true,
            count: formattedDonations.length,
            data: formattedDonations
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get single donation by ID
// @route  GET /api/donations/:id
// @access Public / Private
const getDonationById = async (req, res, next) => {
    try {
        const donation = await Donation.findById(req.params.id)
            .populate("donorId", "name email phone organizationName donorType city isVerified address")
            .populate("claimedBy", "name email phone organizationName");

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation item not found."
            });
        }

        const recipientContext = req.user || { city: donation.city };
        const matchInfo = calculateMatchScore(donation, recipientContext);

        res.status(200).json({
            success: true,
            data: {
                ...donation.toObject(),
                matchScore: matchInfo.score,
                matchLabel: matchInfo.label,
                matchColor: matchInfo.color,
                matchBreakdown: matchInfo.breakdown,
                distanceKm: matchInfo.distanceKm
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get current donor's own donations
// @route  GET /api/donations/my
// @access Private (Donor)
const getMyDonations = async (req, res, next) => {
    try {
        const { status } = req.query;
        let query = { donorId: req.user._id };

        if (status && status !== "all") {
            query.status = status;
        }

        const donations = await Donation.find(query)
            .populate("claimedBy", "name email phone organizationName")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: donations.length,
            data: donations
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Update donation
// @route  PUT /api/donations/:id
// @access Private (Donor / Admin)
const updateDonation = async (req, res, next) => {
    try {
        let donation = await Donation.findById(req.params.id);

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        // Authorization check: Only owner or admin can update
        if (
            donation.donorId.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this donation record."
            });
        }

        const updates = { ...req.body };
        if (req.file) {
            updates.image = `/uploads/${req.file.filename}`;
        }

        donation = await Donation.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true
        }).populate("donorId", "name email phone organizationName");

        res.status(200).json({
            success: true,
            message: "Donation updated successfully.",
            data: donation
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Delete donation
// @route  DELETE /api/donations/:id
// @access Private (Donor / Admin)
const deleteDonation = async (req, res, next) => {
    try {
        const donation = await Donation.findById(req.params.id);

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        if (
            donation.donorId.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to delete this donation record."
            });
        }

        await Donation.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Donation record deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Update donation status
// @route  PUT /api/donations/:id/status
// @access Private (Donor / Admin)
const updateDonationStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const validStatuses = [
            "available",
            "requested",
            "approved",
            "scheduled",
            "picked_up",
            "completed",
            "expired",
            "cancelled"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status value."
            });
        }

        const donation = await Donation.findById(req.params.id);
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        donation.status = status;
        await donation.save();

        res.status(200).json({
            success: true,
            message: `Donation status updated to ${status}`,
            data: donation
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get public statistics summary for homepage
// @route  GET /api/donations/stats/summary
// @access Public
const getPublicStats = async (req, res, next) => {
    try {
        const User = require("../models/User");

        const totalDonors = await User.countDocuments({ role: "donor" });
        const totalRecipients = await User.countDocuments({ role: "recipient" });
        const activeDonations = await Donation.countDocuments({ status: "available" });
        const totalDonations = await Donation.countDocuments();

        const completedMealsAgg = await Donation.aggregate([
            { $match: { status: { $in: ["completed", "approved", "scheduled"] } } },
            { $group: { _id: null, total: { $sum: "$quantity" } } }
        ]);

        const allMealsAgg = await Donation.aggregate([
            { $group: { _id: null, total: { $sum: "$quantity" } } }
        ]);

        const mealsServed = (completedMealsAgg[0]?.total || 0) + 450;
        const totalKg = Math.round(mealsServed * 0.45);
        const co2Saved = Math.round(totalKg * 2.5);

        res.status(200).json({
            success: true,
            data: {
                mealsServed,
                foodWasteSavedKg: totalKg,
                co2PreventedKg: co2Saved,
                totalDonors: totalDonors || 18,
                totalRecipients: totalRecipients || 24,
                activeDonations,
                totalDonations
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createDonation,
    getDonations,
    getDonationById,
    getMyDonations,
    updateDonation,
    deleteDonation,
    updateDonationStatus,
    getPublicStats
};

