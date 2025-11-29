import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const login = useAuthStore((state) => state.login);
    const [email, setEmail] = useState("employee@test.com");
    const [password, setPassword] = useState("123456");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const role = await login(email, password);

            if (role === "employee") {
                navigate("/employee/dashboard");
            } else if (role === "manager") {
                navigate("/manager/dashboard");
            }
        } catch (err) {
            setError("Invalid credentials or server error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #eef2ff, #f9fafb)"
        }}>
            <div style={{
                width: "100%",
                maxWidth: "380px",
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                padding: "24px 22px 26px",
                boxShadow: "0 18px 45px rgba(15, 23, 42, 0.12)",
                border: "1px solid #e5e7eb"
            }}>
                <h2 style={{ margin: "0 0 4px", fontSize: "20px" }}>Leave Portal</h2>
                <p style={{ margin: "0 0 18px", fontSize: "13px", color: "#6b7280" }}>
                    Sign in as employee or manager to continue.
                </p>

                {error && (
                    <p style={{ marginBottom: "10px", fontSize: "13px", color: "#b91c1c" }}>
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div>
                        <label style={{ fontSize: "13px", color: "#4b5563" }}>Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                width: "100%",
                                marginTop: "4px",
                                padding: "8px 9px",
                                fontSize: "14px",
                                borderRadius: "8px",
                                border: "1px solid #d1d5db",
                                backgroundColor: "#f9fafb"
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ fontSize: "13px", color: "#4b5563" }}>Password</label>
                        <input
                            type="password"
                            placeholder="- - - - - - - - "
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{
                                width: "100%",
                                marginTop: "4px",
                                padding: "8px 9px",
                                fontSize: "14px",
                                borderRadius: "8px",
                                border: "1px solid #d1d5db",
                                backgroundColor: "#f9fafb"
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: "6px",
                            backgroundColor: loading ? "#93c5fd" : "#2563eb",
                            color: "#ffffff",
                            border: "none",
                            padding: "9px 0",
                            borderRadius: "8px",
                            fontSize: "14px",
                            fontWeight: 500
                        }}
                    >
                        {loading ? "Signing in..." : "Sign in"}
                    </button>

                    <p style={{ marginTop: "10px", fontSize: "11px", color: "#9ca3af" }}>
                        Test accounts: employee@test.com / manager@test.com (password: 123456)
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
