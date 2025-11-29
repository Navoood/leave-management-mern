import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import EmpDashboard from "./pages/EmpDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import ApplyLeave from "./pages/ApplyLeave";
import MyRequests from "./pages/MyRequests";
import PendingRequests from "./pages/PendingRequests";
import AllRequests from "./pages/AllRequests";
import { useAuthStore } from "./store/authStore";
import Navbar from "./components/Navbar";

function ProtectedRoute({ children, allowedRole }) {
    const { user } = useAuthStore();
    if (!user) return <Navigate to="/login" replace />;
    if (allowedRole && user.role !== allowedRole) return <div>Unauthorized</div>;
    return (
        <>
            <Navbar />
            {children}
        </>
    );
}

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/employee/dashboard"
                    element={
                        <ProtectedRoute allowedRole="employee">
                            <EmpDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/apply-leave"
                    element={
                        <ProtectedRoute allowedRole="employee">
                            <ApplyLeave />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/my-requests"
                    element={
                        <ProtectedRoute allowedRole="employee">
                            <MyRequests />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manager/dashboard"
                    element={
                        <ProtectedRoute allowedRole="manager">
                            <ManagerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manager/pending"
                    element={
                        <ProtectedRoute allowedRole="manager">
                            <PendingRequests />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manager/all"
                    element={
                        <ProtectedRoute allowedRole="manager">
                            <AllRequests />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
