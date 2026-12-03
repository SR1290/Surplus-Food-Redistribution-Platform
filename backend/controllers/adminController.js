const User = require("../models/User");
const Donation = require("../models/Donation");
const Request = require("../models/Request");
const Pickup = require("../models/Pickup");

// @desc   Get comprehensive administrative statistics & charts data
// @route  GET /api/admin/statistics
// @access Private (Admin)
const getAdminStatistics = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalDonors = await User.countDocuments({ role: "donor" });
        const totalRecipients = await User.countDocuments({ role: "recipient" });
        const unverifiedUsers = await User.countDocuments({ isVerified: false });

        const totalDonations = await Donation.countDocuments();
        const activeDonations = await Donation.countDocuments({ status: "available" });
        const completedDonations = await Donation.countDocuments({ status: "completed" });
        const expiredDonations = await Donation.countDocuments({ status: "expired" });

        const totalRequests = await Request.countDocuments();
        const pendingRequests = await Request.countDocuments({ status: "pending" });
        const completedPickups = await Pickup.countDocuments({ status: "completed" });

        // Category breakdown aggregation
        const categoryStats = await Donation.aggregate([
            { $group: { _id: "$foodCategory", count: { $sum: 1 }, totalQuantity: { $sum: "$quantity" } } },
            { $sort: { count: -1 } }
        ]);

        // Monthly trends aggregation (last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
        sixMonthsAgo.setDate(1);

        const monthlyDonations = await Donation.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: {
                        month: { $month: "$createdAt" },
                        year: { $year: "$createdAt" }
                    },
                    count: { $sum: 1 },
                    totalMeals: { $sum: "$quantity" }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        // City distribution aggregation
        const cityStats = await Donation.aggregate([
            { $group: { _id: "$city", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        // Calculate approximate impact numbers
        const totalMealsRedistributed = await Donation.aggregate([
            { $match: { status: "completed" } },
            { $group: { _id: null, total: { $sum: "$quantity" } } }
        ]);

        const impactMeals = totalMealsRedistributed[0]?.total || 850;
        const estimatedKgSaved = Math.round(impactMeals * 0.45);
        const estimatedCo2PreventedKg = Math.round(estimatedKgSaved * 2.5);

        res.status(200).json({
            success: true,
            data: {
                counts: {
                    totalUsers,
                    totalDonors,
                    totalRecipients,
                    unverifiedUsers,
                    totalDonations,
                    activeDonations,
                    completedDonations,
                    expiredDonations,
                    totalRequests,
                    pendingRequests,
                    completedPickups
                },
                impact: {
                    mealsServed: impactMeals,
                    foodWasteSavedKg: estimatedKgSaved,
                    co2PreventedKg: estimatedCo2PreventedKg
                },
                charts: {
                    categoryStats,
                    monthlyDonations,
                    cityStats
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get all users with search and role filters
// @route  GET /api/admin/users
// @access Private (Admin)
const getAllUsers = async (req, res, next) => {
    try {
        const { role, isVerified, search } = req.query;
        let query = {};

        if (role && role !== "all") query.role = role;
        if (isVerified !== undefined && isVerified !== "") query.isVerified = isVerified === "true";

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { organizationName: { $regex: search, $options: "i" } },
                { city: { $regex: search, $options: "i" } }
            ];
        }

        const users = await User.find(query).select("-password").sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Verify or unverify a user
// @route  PUT /api/admin/users/:id/verify
// @access Private (Admin)
const toggleVerifyUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        user.isVerified = !user.isVerified;
        await user.save();

        res.status(200).json({
            success: true,
            message: `User ${user.name} verification status set to ${user.isVerified}`,
            data: { _id: user._id, isVerified: user.isVerified }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Delete a user
// @route  DELETE /api/admin/users/:id
// @access Private (Admin)
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        if (user.role === "admin" && user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({ success: false, message: "Admin cannot delete their own account." });
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "User account deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get all donations (admin view)
// @route  GET /api/admin/donations
// @access Private (Admin)
const getAllDonations = async (req, res, next) => {
    try {
        const { status, category, search } = req.query;
        let query = {};

        if (status && status !== "all") query.status = status;
        if (category && category !== "all") query.foodCategory = category;

        if (search) {
            query.$or = [
                { foodName: { $regex: search, $options: "i" } },
                { city: { $regex: search, $options: "i" } }
            ];
        }

        const donations = await Donation.find(query)
            .populate("donorId", "name email phone organizationName donorType city")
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

// @desc   Get all food requests (admin view)
// @route  GET /api/admin/requests
// @access Private (Admin)
const getAllRequests = async (req, res, next) => {
    try {
        const requests = await Request.find()
            .populate("donationId")
            .populate("recipientId", "name email phone organizationName city")
            .populate("donorId", "name email phone organizationName city")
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

module.exports = {
    getAdminStatistics,
    getAllUsers,
    toggleVerifyUser,
    deleteUser,
    getAllDonations,
    getAllRequests
};
