import { useState } from "react";
import api from "../api/axiosConfig";

function ApplyLeave() {
    const [leaveType, setLeaveType] = useState("sickLeave");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");
    const [message, setMessage] = useState({ text: "", type: "" });

    const calculateDays = () => {
        if (!startDate || !endDate) return 0;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diff = (end - start) / (1000 * 60 * 60 * 24) + 1;
        return diff > 0 ? diff : 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: "", type: "" });

        const totalDays = calculateDays();
        if (totalDays <= 0) {
            setMessage({ text: "Please select valid dates.", type: "error" });
            return;
        }

        try {
            await api.post("/employee/apply", {
                leaveType,
                startDate,
                endDate,
                totalDays,
                reason,
            });
            setMessage({ text: "Leave applied successfully.", type: "success" });
            setReason("");
            setStartDate("");
            setEndDate("");
            setLeaveType("sickLeave");
        } catch (err) {
            setMessage({ text: "Error applying leave. Try again.", type: "error" });
        }
    };

    const totalDays = calculateDays();

    return (
        <main className="main-layout">
            <h2>Apply for Leave</h2>
            <div className="card form-card">
                <form onSubmit={handleSubmit}>
                    <label>
                        Leave type
                        <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)}>
                            <option value="sickLeave">Sick leave</option>
                            <option value="casualLeave">Casual leave</option>
                            <option value="vacation">Vacation</option>
                        </select>
                    </label>
                    <label>
                        Start date
                        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                    </label>
                    <label>
                        End date
                        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                    </label>
                    <label>
                        Reason
                        <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
                    </label>
                    {totalDays > 0 && (
                        <span style={{ fontSize: "13px", color: "#6b7280" }}>
                            Total days: {totalDays}
                        </span>
                    )}
                    <button type="submit">Submit request</button>
                    {message.text && (
                        <p className={`message ${message.type === "error" ? "error" : "success"}`}>
                            {message.text}
                        </p>
                    )}
                </form>
            </div>
        </main>
    );
}

export default ApplyLeave;
