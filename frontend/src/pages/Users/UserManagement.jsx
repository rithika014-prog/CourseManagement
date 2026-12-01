import React, { useEffect, useState } from "react";
import {
    getUsers,
    addUser,
    updateUser,
    deleteUser
} from "../../services/userService";

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (error) {
            setMessage("Failed to fetch users");
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Add or update user
    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            name: name.trim(),
            email: email.trim(),
            password
        };

        if (!userData.name || !userData.email || !password) {
            setMessage("All fields are required");
            return;
        }

        try {
            if (editingId) {
                await updateUser(editingId, userData);
                setMessage("User updated successfully!");
            } else {
                await addUser(userData);
                setMessage("User added successfully!");
            }

            setName("");
            setEmail("");
            setPassword("");
            setEditingId(null);

            await fetchUsers();

        } catch (error) {
            setMessage(error.response?.data?.message || "Operation failed");
        }
    };

    // Edit user
    const handleEdit = (user) => {
        setName(user.name);
        setEmail(user.email);
        setPassword("");
        setEditingId(user._id);
        setMessage("Enter a new password to update this user.");
    };

    // Delete user
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await deleteUser(id);
            setMessage("User deleted successfully!");
            await fetchUsers();
        } catch (error) {
            setMessage("Failed to delete user");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-5">User Management</h1>

            {message && (
                <p className="mb-4 text-blue-600">{message}</p>
            )}

            <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow mb-6">
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    {editingId ? "Update User" : "Add User"}
                </button>
            </form>

            <h2 className="text-xl font-semibold mb-3">All Users</h2>

            {users.map((user) => (
                <div key={user._id} className="bg-gray-100 p-4 mb-3 rounded">
                    <h3 className="font-bold">{user.name}</h3>
                    <p>{user.email}</p>

                    <button
                        onClick={() => handleEdit(user)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 mt-2"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => handleDelete(user._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded mt-2"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default UserManagement;