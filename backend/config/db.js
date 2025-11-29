const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "leave_management"
        });
        console.log("🟢 MongoDB Connected");
    } catch (error) {
        console.error("🔴 MongoDB Connection Error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;
