const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
    getAllRequests,
    getPendingRequests,
    approveRequest,
    rejectRequest
} = require("../controllers/managerController");

router.get("/all", auth, getAllRequests);
router.get("/pending", auth, getPendingRequests);
router.put("/:id/approve", auth, approveRequest);
router.put("/:id/reject", auth, rejectRequest);

module.exports = router;
