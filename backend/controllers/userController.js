const User = require("../models/User");
const Donation = require("../models/Donation");
const Request = require("../models/Request");
const Pickup = require("../models/Pickup");
const bcrypt = require("bcryptjs");

// @desc   Get current user profile with summary stats
// @route  GET /api/users/profile
// @access Private
const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        let stats = {};
        if (user.role === "donor") {
            const totalDonations = await Donation.countDocuments({ donorId: user._id });
            const completedDonations = await Donation.countDocuments({ donorId: user._id, status: "completed" });
            const activeDonations = await Donation.countDocuments({ donorId: user._id, status: "available" });
            stats = { totalDonations, completedDonations, activeDonations };
        } else if (user.role === "recipient") {
            const totalRequests = await Request.countDocuments({ recipientId: user._id });
            const completedPickups = await Pickup.countDocuments({ recipientId: user._id, status: "completed" });
            const pendingRequests = await Request.countDocuments({ recipientId: user._id, status: "pending" });
            stats = { totalRequests, completedPickups, pendingRequests };
        }

        res.status(200).json({
            success: true,
            data: { user, stats }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Update user profile
// @route  PUT /api/users/profile
// @access Private
const updateUserProfile = async (req, res, next) => {
    try {
        const {
            name,
            phone,
            address,
            city,
            organizationName,
            organizationType,
            donorType,
            profileImage
        } = req.body;

        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        if (name) user.name = name.trim();
        if (phone !== undefined) user.phone = phone.trim();
        if (address !== undefined) user.address = address.trim();
        if (city !== undefined) user.city = city.trim();
        if (organizationName !== undefined) user.organizationName = organizationName.trim();
        if (organizationType !== undefined) user.organizationType = organizationType.trim();
        if (donorType !== undefined) user.donorType = donorType.trim();
        if (profileImage !== undefined) user.profileImage = profileImage;

        const updatedUser = await user.save();

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                address: updatedUser.address,
                city: updatedUser.city,
                role: updatedUser.role,
                organizationName: updatedUser.organizationName,
                organizationType: updatedUser.organizationType,
                donorType: updatedUser.donorType,
                profileImage: updatedUser.profileImage,
                isVerified: updatedUser.isVerified
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Change user password
// @route  PUT /api/users/password
// @access Private
const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide current password and new password."
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters long."
            });
        }

        const user = await User.findById(req.user._id);
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Current password does not match."
            });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.status(200).json({
            success: true,
            message: "Password changed successfully."
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUserProfile,
    updateUserProfile,
    changePassword
};
