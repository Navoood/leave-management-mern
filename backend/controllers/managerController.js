const LeaveRequest = require("../models/LeaveRequest");
const User = require("../models/User");

exports.getAllRequests = async (req, res) => {
    try {
        const requests = await LeaveRequest.find().populate("userId", "name email");
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getPendingRequests = async (req, res) => {
    try {
        const pending = await LeaveRequest.find({ status: "pending" }).populate("userId", "name email");
        res.json(pending);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.approveRequest = async (req, res) => {
    try {
        const requestId = req.params.id;

        const updated = await LeaveRequest.findByIdAndUpdate(
            requestId,
            { status: "approved" },
            { new: true }
        );

        if (!updated) return res.status(404).json({ message: "Request not found" });

        res.json({ message: "Leave approved", updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.rejectRequest = async (req, res) => {
    try {
        const requestId = req.params.id;
        const { managerComment } = req.body;

        const updated = await LeaveRequest.findByIdAndUpdate(
            requestId,
            { status: "rejected", managerComment },
            { new: true }
        );

        if (!updated) return res.status(404).json({ message: "Request not found" });

        res.json({ message: "Leave rejected", updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
