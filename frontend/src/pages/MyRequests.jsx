import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function statusClass(status) {
    if (status === "approved") return "status-pill status-approved";
    if (status === "rejected") return "status-pill status-rejected";
    return "status-pill status-pending";
}

function MyRequests() {
    const [requests, setRequests] = useState([]);

    const fetchRequests = async () => {
        try {
            const res = await api.get("/employee/my-requests");
            setRequests(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleCancel = async (id) => {
        try {
            await api.delete(`/employee/${id}`);
            fetchRequests();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <main className="main-layout">
            <h2>My leave requests</h2>
            <div className="card list-card">
                {requests.length === 0 && <p>No requests yet.</p>}
                {requests.map((req) => (
                    <div key={req._id} className="list-item">
                        <div className="list-item-title">
                            {req.leaveType} ·{" "}
                            <span className={statusClass(req.status)}>{req.status}</span>
                        </div>
                        <div className="list-item-meta">
                            {req.startDate} → {req.endDate} · {req.totalDays} day(s)
                        </div>
                        {req.managerComment && (
                            <div className="list-item-meta">
                                Manager comment: {req.managerComment}
                            </div>
                        )}
                        {req.status === "pending" && (
                            <div className="list-item-actions">
                                <button onClick={() => handleCancel(req._id)}>Cancel request</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </main>
    );
}

export default MyRequests;
