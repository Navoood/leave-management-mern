import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function statusClass(status) {
    if (status === "approved") return "status-pill status-approved";
    if (status === "rejected") return "status-pill status-rejected";
    return "status-pill status-pending";
}

function AllRequests() {
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const res = await api.get("/manager/all");
                setRequests(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAll();
    }, []);

    return (
        <main className="main-layout">
            <h2>All leave requests</h2>
            <div className="table-wrapper" style={{ marginTop: "12px" }}>
                {requests.length === 0 && <p>No requests found.</p>}
                {requests.length > 0 && (
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Type</th>
                                <th>Dates</th>
                                <th>Days</th>
                                <th>Status</th>
                                <th>Manager comment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((req) => (
                                <tr key={req._id}>
                                    <td>{req.userId?.name} ({req.userId?.email})</td>
                                    <td>{req.leaveType}</td>
                                    <td>{req.startDate} → {req.endDate}</td>
                                    <td>{req.totalDays}</td>
                                    <td>
                                        <span className={statusClass(req.status)}>{req.status}</span>
                                    </td>
                                    <td>{req.managerComment || "-"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </main>
    );
}

export default AllRequests;
