import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function statusClass(status) {
    if (status === "approved") return "status-pill status-approved";
    if (status === "rejected") return "status-pill status-rejected";
    return "status-pill status-pending";
}

function PendingRequests() {
    const [requests, setRequests] = useState([]);

    const fetchPending = async () => {
        try {
            const res = await api.get("/manager/pending");
            setRequests(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchPending();
    }, []);

    const handleApprove = async (id) => {
        try {
            await api.put(`/manager/${id}/approve`);
            fetchPending();
        } catch (err) {
            console.error(err);
        }
    };

    const handleReject = async (id) => {
        try {
            const comment = prompt("Enter rejection comment (optional):") || "";
            await api.put(`/manager/${id}/reject`, { managerComment: comment });
            fetchPending();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <main className="main-layout">
            <h2>Pending requests</h2>
            <div className="card list-card">
                {requests.length === 0 && <p>No pending requests.</p>}
                {requests.map((req) => (
                    <div key={req._id} className="list-item">
                        <div className="list-item-title">
                            {req.userId?.name} ({req.userId?.email}) ·{" "}
                            <span className={statusClass(req.status)}>{req.status}</span>
                        </div>
                        <div className="list-item-meta">
                            {req.leaveType} · {req.startDate} → {req.endDate} · {req.totalDays} day(s)
                        </div>
                        <div className="list-item-actions">
                            <button onClick={() => handleApprove(req._id)} style={{ marginRight: "8px" }}>
                                Approve
                            </button>
                            <button onClick={() => handleReject(req._id)}>
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default PendingRequests;
