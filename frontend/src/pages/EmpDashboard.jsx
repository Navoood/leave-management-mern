import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function EmpDashboard() {
    const [stats, setStats] = useState({ total: 0, approved: 0, pending: 0 });
    const [balance, setBalance] = useState({ sickLeave: 0, casualLeave: 0, vacation: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const dashRes = await api.get("/dashboard/employee");
                const balRes = await api.get("/employee/balance");
                setStats(dashRes.data);
                setBalance(balRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <main className="main-layout">
            <h2>Employee Overview</h2>
            <div className="card-grid" style={{ marginTop: "16px" }}>
                <div className="card">
                    <h3>Total Requests</h3>
                    <div className="card-value">{stats.total}</div>
                </div>
                <div className="card">
                    <h3>Approved</h3>
                    <div className="card-value">{stats.approved}</div>
                </div>
                <div className="card">
                    <h3>Pending</h3>
                    <div className="card-value">{stats.pending}</div>
                </div>
            </div>

            <h3 style={{ marginTop: "24px" }}>Leave Balance</h3>
            <div className="card-grid" style={{ marginTop: "10px" }}>
                <div className="card">
                    <h3>Sick Leave</h3>
                    <div className="card-value">{balance.sickLeave}</div>
                </div>
                <div className="card">
                    <h3>Casual Leave</h3>
                    <div className="card-value">{balance.casualLeave}</div>
                </div>
                <div className="card">
                    <h3>Vacation</h3>
                    <div className="card-value">{balance.vacation}</div>
                </div>
            </div>
        </main>
    );
}

export default EmpDashboard;
