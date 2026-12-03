import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await API.post("/users/register", {
                name,
                email,
                password
            });

            setMessage("Registration successful!");

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen">
            <form
                onSubmit={handleRegister}
                className="bg-white shadow-lg rounded-xl p-8 w-96"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">
                    Create Account
                </h2>

                <input
                    type="text"
                    placeholder="Name"
                    className="border p-3 w-full mb-4 rounded"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    placeholder="Password (minimum 8 characters)"
                    className="border p-3 w-full mb-4 rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                {message && (
                    <p className="text-green-600 mb-3">{message}</p>
                )}

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-3 w-full rounded"
                >
                    Register
                </button>

                <p className="mt-4 text-center">
                    Already have an account?
                    <button
                        type="button"
                        className="text-blue-600 ml-1"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Register;