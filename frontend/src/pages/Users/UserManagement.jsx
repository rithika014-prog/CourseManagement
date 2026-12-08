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
    const [loading, setLoading] = useState(true);

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (error) {
            setMessage("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Reset form
    const resetForm = () => {
        setName("");
        setEmail("");
        setPassword("");
        setEditingId(null);
    };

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

            resetForm();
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

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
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

    // Get initials
    const getInitials = (name) => {
        return name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-600 p-8 md:p-12 text-white shadow-2xl shadow-indigo-200/60">

                <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"></div>
                <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-blue-300/20 blur-2xl"></div>

                <div className="relative z-10">
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-100 backdrop-blur-md">
                        ADMIN WORKSPACE
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
                        User Management 👥
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
                        Manage your platform users, add new members, and keep
                        your workspace organized.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="group rounded-2xl border border-indigo-100 bg-white/90 p-6 shadow-lg shadow-indigo-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-slate-500">
                                Total Users
                            </p>

                            <h2 className="mt-3 text-3xl font-extrabold text-indigo-950">
                                {users.length}
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                Registered platform users
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                            👥
                        </div>
                    </div>
                </div>

                <div className="group rounded-2xl border border-blue-100 bg-white/90 p-6 shadow-lg shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-slate-500">
                                Workspace Status
                            </p>

                            <h2 className="mt-3 text-3xl font-extrabold text-blue-700">
                                Active
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                User management system
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                            ✨
                        </div>
                    </div>
                </div>

            </div>

            {/* Message */}
            {message && (
                <div className="mt-6 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm font-medium text-blue-700">
                    <span>{message}</span>

                    <button
                        onClick={() => setMessage("")}
                        className="ml-4 font-bold text-blue-500 hover:text-blue-800"
                    >
                        ✕
                    </button>
                </div>
            )}

            {/* Add / Edit User Form */}
            <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 md:p-8">

                <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
                        {editingId ? "✏️" : "➕"}
                    </div>

                    <div>
                        <h2 className="text-xl font-extrabold text-slate-800">
                            {editingId ? "Update User" : "Add New User"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {editingId
                                ? "Edit the selected user's information"
                                : "Enter details to create a new user account"}
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                        />

                        <p className="mt-2 text-xs text-slate-400">
                            {editingId
                                ? "Enter a new password to update this user."
                                : "Create a password for the new user account."}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">

                        <button
                            type="submit"
                            className="rounded-xl bg-gradient-to-r from-indigo-700 to-blue-600 px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {editingId ? "Update User →" : "Add User +"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-xl border border-slate-200 bg-slate-100 px-7 py-3 font-semibold text-slate-600 transition hover:bg-slate-200"
                            >
                                Cancel
                            </button>
                        )}

                    </div>
                </form>
            </div>

            {/* All Users */}
            <div className="mt-10">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-2xl font-extrabold text-slate-800">
                            All Users
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            View and manage registered users
                        </p>
                    </div>

                    <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
                        {users.length} Users
                    </span>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-md">
                        <p className="font-medium text-indigo-600">
                            Loading users...
                        </p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && users.length === 0 && (
                    <div className="rounded-3xl border border-dashed border-indigo-200 bg-white p-12 text-center shadow-sm">
                        <div className="text-5xl">👥</div>

                        <h3 className="mt-4 text-xl font-bold text-slate-800">
                            No Users Found
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Add a new user to get started.
                        </p>
                    </div>
                )}

                {/* User Cards */}
                {!loading && users.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {users.map((user) => (
                            <div
                                key={user._id}
                                className="group rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                            >

                                <div className="flex items-center gap-4">

                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 text-lg font-extrabold text-white shadow-lg shadow-indigo-200 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                                        {getInitials(user.name)}
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="truncate text-lg font-bold text-slate-800">
                                            {user.name}
                                        </h3>

                                        <p className="truncate text-sm text-slate-500">
                                            {user.email}
                                        </p>
                                    </div>

                                </div>

                                <div className="my-5 border-t border-slate-100"></div>

                                <div className="flex items-center justify-between">
                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                                        ● Registered User
                                    </span>

                                    <span className="text-xs text-slate-400">
                                        ID: {user._id.slice(-6)}
                                    </span>
                                </div>

                                <div className="mt-6 flex gap-3">

                                    <button
                                        onClick={() => handleEdit(user)}
                                        className="flex-1 rounded-xl bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-700 transition hover:bg-amber-100"
                                    >
                                        ✏️ Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(user._id)}
                                        className="flex-1 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
                                    >
                                        🗑 Delete
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
};

export default UserManagement;