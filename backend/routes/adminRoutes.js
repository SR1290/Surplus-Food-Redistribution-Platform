const express = require("express");
const router = express.Router();
const {
    getAdminStatistics,
    getAllUsers,
    toggleVerifyUser,
    deleteUser,
    getAllDonations,
    getAllRequests
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/roleMiddleware");

router.use(protect, requireAdmin);

router.get("/statistics", getAdminStatistics);
router.get("/users", getAllUsers);
router.put("/users/:id/verify", toggleVerifyUser);
router.delete("/users/:id", deleteUser);
router.get("/donations", getAllDonations);
router.get("/requests", getAllRequests);

module.exports = router;
