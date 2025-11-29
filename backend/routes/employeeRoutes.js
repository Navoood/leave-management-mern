const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
    applyLeave,
    getMyRequests,
    cancelRequest,
    getLeaveBalance
} = require("../controllers/employeeController");

router.post("/apply", auth, applyLeave);
router.get("/my-requests", auth, getMyRequests);
router.delete("/:id", auth, cancelRequest);
router.get("/balance", auth, getLeaveBalance);

module.exports = router;
