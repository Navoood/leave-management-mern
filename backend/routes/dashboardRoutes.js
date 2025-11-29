const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
    employeeDashboard,
    managerDashboard
} = require("../controllers/dashboardController");

router.get("/employee", auth, employeeDashboard);
router.get("/manager", auth, managerDashboard);

module.exports = router;
