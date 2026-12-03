import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await API.post("/users/login", { email, password });
            navigate("/tasks");
        } catch (error) {
            setMessage(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen">
            <form onSubmit={handleLogin}
                className="bg-white shadow-lg rounded-xl p-8 w-96">

                <h2 className="text-2xl font-bold mb-6 text-center">
                    Login
                </h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-3 w-full mb-4 rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-3 w-full mb-4 rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {message && <p className="text-red-500 mb-3">{message}</p>}

                <button className="bg-blue-600 text-white p-3 w-full rounded">
                    Login
                </button>

                <p className="mt-4 text-center">
                    Don't have an account?
                    <button type="button"
                        className="text-blue-600 ml-1"
                        onClick={() => navigate("/signup")}>
                        Sign Up
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Login;