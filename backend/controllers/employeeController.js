const LeaveRequest = require("../models/LeaveRequest");
const User = require("../models/User");

exports.applyLeave = async (req, res) => {
    try {
        const { leaveType, startDate, endDate, totalDays, reason } = req.body;
        const userId = req.user.id;

        const leave = await LeaveRequest.create({
            userId,
            leaveType,
            startDate,
            endDate,
            totalDays,
            reason
        });

        res.json({ message: "Leave applied successfully", leave });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMyRequests = async (req, res) => {
    try {
        const userId = req.user.id;
        const requests = await LeaveRequest.find({ userId }).sort({ createdAt: -1 });

        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.cancelRequest = async (req, res) => {
    try {
        const requestId = req.params.id;

        const request = await LeaveRequest.findById(requestId);
        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.status !== "pending") {
            return res.status(400).json({ message: "Only pending requests can be cancelled" });
        }

        await request.deleteOne();

        res.json({ message: "Leave request cancelled" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getLeaveBalance = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId).select("leaveBalance");

        res.json(user.leaveBalance);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
