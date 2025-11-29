const mongoose = require("mongoose");

const leaveRequestSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    leaveType: {
        type: String,
        enum: ["sickLeave", "casualLeave", "vacation"],
        required: true
    },

    startDate: {
        type: String,
        required: true
    },

    endDate: {
        type: String,
        required: true
    },

    totalDays: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    },

    reason: {
        type: String,
        required: true
    },

    managerComment: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("LeaveRequest", leaveRequestSchema);
