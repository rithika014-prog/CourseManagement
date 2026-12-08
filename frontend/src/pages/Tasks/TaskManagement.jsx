import React, { useEffect, useState } from "react";

import {
    getTasks,
    addTask,
    updateTask,
    deleteTask,
    summarizeTask
} from "../../services/taskService";

const USER_ID = "6b0eea8eaf27bc1069454100";

const TaskManagement = () => {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [attachment, setAttachment] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [summaries, setSummaries] = useState({});
    const [summarizingId, setSummarizingId] = useState(null);

    // Fetch Tasks
    const fetchTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data);
        } catch (error) {
            setMessage("Failed to fetch tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add or Update Task
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setMessage("Task title is required");
            return;
        }

        if (attachment && attachment.size > 5 * 1024 * 1024) {
            setMessage("Image size must be less than 5 MB");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("title", title.trim());
            formData.append("description", description.trim());
            formData.append("userId", USER_ID);
            formData.append("status", status);

            if (attachment) {
                formData.append("attachment", attachment);
            }

            if (editingId) {
                await updateTask(editingId, formData);
                setMessage("Task updated successfully!");
            } else {
                await addTask(formData);
                setMessage("Task added successfully!");
            }

            setTitle("");
            setDescription("");
            setStatus("Pending");
            setAttachment(null);
            setEditingId(null);

            await fetchTasks();

        } catch (error) {
            setMessage(error.response?.data?.message || "Operation failed");
        } finally {
            setLoading(false);
        }
    };

    // AI Task Summarizer
    const handleSummarize = async (task) => {
        try {
            setSummarizingId(task._id);
            setMessage("");

            const response = await summarizeTask(
                task.title,
                task.description || ""
            );

            setSummaries((prev) => ({
                ...prev,
                [task._id]: response.data.summary
            }));

        } catch (error) {
            if (error.code === "ECONNABORTED") {
                setMessage("AI is taking too long. Please try again.");
            } else {
                setMessage(
                    error.response?.data?.message || "AI summarization failed"
                );
            }
        } finally {
            setSummarizingId(null);
        }
    };

    // Edit Task
    const handleEdit = (task) => {
        setTitle(task.title);
        setDescription(task.description || "");
        setStatus(task.status || "Pending");
        setEditingId(task._id);
        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete Task
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await deleteTask(id);
            setMessage("Task deleted successfully!");
            await fetchTasks();
        } catch (error) {
            setMessage("Failed to delete task");
        }
    };

    // Status Badge Colors
    const getStatusStyle = (status) => {
        switch (status) {
            case "Completed":
                return "bg-emerald-100 text-emerald-700 border-emerald-200";

            case "In Progress":
                return "bg-purple-100 text-purple-700 border-purple-200";

            default:
                return "bg-orange-100 text-orange-700 border-orange-200";
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 p-4 sm:p-6 lg:p-8">

            {/* HEADER */}

            <div className="relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-600 p-8 md:p-10 text-white shadow-2xl shadow-indigo-200/50">

                <div className="relative z-10 max-w-2xl">

                    <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest text-blue-100">
                        WORKSPACE
                    </span>

                    <h1 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">
                        Task Management 🚀
                    </h1>

                    <p className="mt-3 text-sm leading-7 text-blue-100 md:text-base">
                        Organize your work, track your progress and manage all
                        your tasks efficiently in one place.
                    </p>

                </div>

                <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl"></div>

                <div className="absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl"></div>

                <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 lg:flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 text-6xl shadow-xl">
                    📋
                </div>

            </div>


            {/* TASK STATISTICS */}

            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {[
                    {
                        title: "Total Tasks",
                        value: tasks.length,
                        icon: "📋",
                        color: "bg-blue-100",
                        border: "border-blue-500"
                    },
                    {
                        title: "Pending",
                        value: tasks.filter(task => task.status === "Pending").length,
                        icon: "⏳",
                        color: "bg-orange-100",
                        border: "border-orange-500"
                    },
                    {
                        title: "In Progress",
                        value: tasks.filter(task => task.status === "In Progress").length,
                        icon: "⚡",
                        color: "bg-purple-100",
                        border: "border-purple-500"
                    },
                    {
                        title: "Completed",
                        value: tasks.filter(task => task.status === "Completed").length,
                        icon: "✅",
                        color: "bg-emerald-100",
                        border: "border-emerald-500"
                    }
                ].map((item, index) => (

                    <div
                        key={index}
                        className={`rounded-2xl border ${item.border} border-opacity-30 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                    >

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    {item.title}
                                </p>

                                <h3 className="mt-3 text-4xl font-extrabold text-slate-800">
                                    {item.value}
                                </h3>
                            </div>

                            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} text-3xl`}>
                                {item.icon}
                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* SUCCESS / ERROR MESSAGE */}

            {message && (

                <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm font-medium text-blue-700 shadow-sm">
                    {message}
                </div>

            )}


            {/* ADD TASK FORM */}

            <div className="mb-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50">

                <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-blue-50 px-6 py-5">

                    <h2 className="text-xl font-extrabold text-slate-800">
                        {editingId ? "✏️ Update Your Task" : "✨ Create a New Task"}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Add your task details and organize your work.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Task Title
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your task title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                        />
                    </div>


                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Task Description
                        </label>

                        <textarea
                            placeholder="Describe your task..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows="4"
                            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                        />
                    </div>


                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Task Status
                            </label>

                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                            >
                                <option value="Pending">⏳ Pending</option>
                                <option value="In Progress">⚡ In Progress</option>
                                <option value="Completed">✅ Completed</option>
                            </select>
                        </div>


                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Attachment (Image)
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setAttachment(e.target.files[0])}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-4 file:py-2 file:font-semibold file:text-indigo-700"
                            />
                        </div>

                    </div>


                    <div className="flex flex-wrap gap-3 pt-2">

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:from-purple-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading
                                ? "Please wait..."
                                : editingId
                                    ? "✏️ Update Task"
                                    : "＋ Add New Task"}
                        </button>

                        {editingId && (

                            <button
                                type="button"
                                onClick={() => {
                                    setTitle("");
                                    setDescription("");
                                    setStatus("Pending");
                                    setAttachment(null);
                                    setEditingId(null);
                                    setMessage("");
                                }}
                                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                                Cancel
                            </button>

                        )}

                    </div>

                </form>

            </div>


            {/* ALL TASKS */}

            <div className="mb-6 flex items-center justify-between">

                <div>
                    <h2 className="text-2xl font-extrabold text-slate-800">
                        My Tasks 📌
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage and track your daily activities.
                    </p>
                </div>

                <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
                    {tasks.length} Tasks
                </span>

            </div>


            {/* TASK LIST */}

            {tasks.length === 0 ? (

                <div className="rounded-3xl border-2 border-dashed border-indigo-200 bg-white/70 px-6 py-16 text-center">

                    <div className="mb-4 text-6xl">
                        📋
                    </div>

                    <h3 className="text-xl font-bold text-slate-700">
                        No Tasks Yet
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Create your first task using the form above.
                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                    {tasks.map((task) => (

                        <div
                            key={task._id}
                            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100"
                        >

                            <div className="p-6">

                                {/* TASK TITLE AND STATUS */}

                                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">

                                    <h3 className="text-xl font-extrabold text-slate-800">
                                        {task.title}
                                    </h3>

                                    <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusStyle(task.status)}`}>
                                        {task.status}
                                    </span>

                                </div>


                                {/* DESCRIPTION */}

                                <p className="min-h-12 text-sm leading-7 text-slate-500">
                                    {task.description || "No description provided."}
                                </p>


                                {/* ATTACHMENT */}

                                {task.attachment?.url && (

                                    <img
                                        src={task.attachment.url}
                                        alt="Task attachment"
                                        className="mt-4 h-48 w-full rounded-2xl object-cover shadow-sm"
                                    />

                                )}


                                {/* AI SUMMARY */}

                                {summaries[task._id] && (

                                    <div className="mt-5 rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50 p-5">

                                        <h4 className="mb-3 font-bold text-purple-800">
                                            ✨ AI Generated Summary
                                        </h4>

                                        <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
                                            {summaries[task._id]}
                                        </p>

                                    </div>

                                )}


                                {/* ACTION BUTTONS */}

                                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">

                                    <button
                                        onClick={() => handleEdit(task)}
                                        className="rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-bold text-amber-700 transition hover:bg-amber-200"
                                    >
                                        ✏️ Edit
                                    </button>


                                    <button
                                        onClick={() => handleSummarize(task)}
                                        disabled={summarizingId === task._id}
                                        className="rounded-xl bg-purple-100 px-4 py-2.5 text-sm font-bold text-purple-700 transition hover:bg-purple-200 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {summarizingId === task._id
                                            ? "Generating..."
                                            : "✨ AI Summarize"}
                                    </button>


                                    <button
                                        onClick={() => handleDelete(task._id)}
                                        className="rounded-xl bg-red-100 px-4 py-2.5 text-sm font-bold text-red-700 transition hover:bg-red-200"
                                    >
                                        🗑️ Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default TaskManagement;