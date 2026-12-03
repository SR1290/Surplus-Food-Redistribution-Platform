const express = require("express");
const router = express.Router();
const {
    createDonation,
    getDonations,
    getDonationById,
    getMyDonations,
    updateDonation,
    deleteDonation,
    updateDonationStatus,
    getPublicStats
} = require("../controllers/donationController");
const { protect } = require("../middleware/authMiddleware");
const { requireDonor } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Optional Auth Middleware for Public/Semi-public listings
const optionalAuth = async (req, res, next) => {
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        try {
            const token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET || "foodconnect_jwt_secret_key_super_secure_2026_mca_project"
            );
            req.user = await User.findById(decoded.id).select("-password");
        } catch (e) {
            // Ignore error and continue as guest
        }
    }
    next();
};

// Public / Semi-public routes
router.get("/", optionalAuth, getDonations);
router.get("/stats/summary", getPublicStats);

// Donor Private Routes
router.get("/my", protect, requireDonor, getMyDonations);
router.post("/", protect, requireDonor, upload.single("image"), createDonation);

// Single Donation Details (must come after /my and /stats)
router.get("/:id", optionalAuth, getDonationById);
router.put("/:id", protect, upload.single("image"), updateDonation);
router.delete("/:id", protect, deleteDonation);
router.put("/:id/status", protect, updateDonationStatus);

module.exports = router;
