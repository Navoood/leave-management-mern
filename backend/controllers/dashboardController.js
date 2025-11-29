const LeaveRequest = require("../models/LeaveRequest");

exports.employeeDashboard = async (req, res) => {
    try {
        const userId = req.user.id;

        const total = await LeaveRequest.countDocuments({ userId });
        const approved = await LeaveRequest.countDocuments({ userId, status: "approved" });
        const pending = await LeaveRequest.countDocuments({ userId, status: "pending" });

        res.json({ total, approved, pending });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.managerDashboard = async (req, res) => {
    try {
        const total = await LeaveRequest.countDocuments();
        const pending = await LeaveRequest.countDocuments({ status: "pending" });
        const approved = await LeaveRequest.countDocuments({ status: "approved" });
        const rejected = await LeaveRequest.countDocuments({ status: "rejected" });

        res.json({ total, pending, approved, rejected });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
