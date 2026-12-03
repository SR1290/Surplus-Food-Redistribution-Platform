const express = require("express");
const router = express.Router();
const {
    createPickup,
    getMyPickups,
    getPickupById,
    updatePickup,
    completePickup
} = require("../controllers/pickupController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", createPickup);
router.get("/my", getMyPickups);
router.get("/:id", getPickupById);
router.put("/:id", updatePickup);
router.put("/:id/complete", completePickup);

module.exports = router;
