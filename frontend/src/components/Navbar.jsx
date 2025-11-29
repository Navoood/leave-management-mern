import { NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Navbar() {
    const { user, logout } = useAuthStore();

    if (!user) return null;

    const handleLogout = () => {
        logout();
        window.location.href = "/login";
    };

    return (
        <header className="navbar-root">
            <div className="navbar-inner">
                <div className="nav-left">
                    <span>{user.name} ({user.role})</span>
                </div>
                <nav className="nav-links">
                    {user.role === "employee" && (
                        <>
                            <NavLink to="/employee/dashboard" className={({ isActive }) => isActive ? "active-link" : ""}>
                                Dashboard
                            </NavLink>
                            <NavLink to="/employee/apply-leave" className={({ isActive }) => isActive ? "active-link" : ""}>
                                Apply Leave
                            </NavLink>
                            <NavLink to="/employee/my-requests" className={({ isActive }) => isActive ? "active-link" : ""}>
                                My Requests
                            </NavLink>
                        </>
                    )}
                    {user.role === "manager" && (
                        <>
                            <NavLink to="/manager/dashboard" className={({ isActive }) => isActive ? "active-link" : ""}>
                                Dashboard
                            </NavLink>
                            <NavLink to="/manager/pending" className={({ isActive }) => isActive ? "active-link" : ""}>
                                Pending
                            </NavLink>
                            <NavLink to="/manager/all" className={({ isActive }) => isActive ? "active-link" : ""}>
                                All Requests
                            </NavLink>
                        </>
                    )}
                </nav>
                <div className="nav-right">
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
