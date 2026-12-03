const express = require("express");
const router = express.Router();
const {
    createRequest,
    getMyRequests,
    getReceivedRequests,
    approveRequest,
    rejectRequest,
    cancelRequest
} = require("../controllers/requestController");
const { protect } = require("../middleware/authMiddleware");
const { requireRecipient, requireDonor } = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", requireRecipient, createRequest);
router.get("/my", requireRecipient, getMyRequests);
router.get("/received", requireDonor, getReceivedRequests);
router.put("/:id/approve", requireDonor, approveRequest);
router.put("/:id/reject", requireDonor, rejectRequest);
router.put("/:id/cancel", cancelRequest);

module.exports = router;
