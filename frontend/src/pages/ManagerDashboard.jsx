import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function ManagerDashboard() {
    const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get("/dashboard/manager");
                setStats(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <main className="main-layout">
            <h2>Manager Overview</h2>
            <div className="card-grid" style={{ marginTop: "16px" }}>
                <div className="card">
                    <h3>Total Requests</h3>
                    <div className="card-value">{stats.total}</div>
                </div>
                <div className="card">
                    <h3>Pending</h3>
                    <div className="card-value">{stats.pending}</div>
                </div>
                <div className="card">
                    <h3>Approved</h3>
                    <div className="card-value">{stats.approved}</div>
                </div>
                <div className="card">
                    <h3>Rejected</h3>
                    <div className="card-value">{stats.rejected}</div>
                </div>
            </div>
        </main>
    );
}

export default ManagerDashboard;
