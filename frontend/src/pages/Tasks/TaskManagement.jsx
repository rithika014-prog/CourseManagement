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

    // Fetch tasks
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

    // Add or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setMessage("Task title is required");
            return;
        }

        // Validate image size (5 MB maximum)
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
            setMessage(
                error.response?.data?.message || "AI summarization failed"
            );
        } finally {
            setSummarizingId(null);
        }
    };

    // Edit task
    const handleEdit = (task) => {
        setTitle(task.title);
        setDescription(task.description || "");
        setStatus(task.status || "Pending");
        setEditingId(task._id);
        setMessage("");
    };

    // Delete task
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

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-5">Task Management</h1>

            {message && (
                <p className="mb-4 text-blue-600">{message}</p>
            )}

            <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow mb-6">
                <input
                    type="text"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                />

                <textarea
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAttachment(e.target.files[0])}
                    className="border p-2 w-full mb-3 rounded"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    {loading ? "Please wait..." : editingId ? "Update Task" : "Add Task"}
                </button>
            </form>

            <h2 className="text-xl font-semibold mb-3">All Tasks</h2>

            {tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                tasks.map((task) => (
                    <div key={task._id} className="bg-gray-100 p-4 mb-3 rounded">
                        <h3 className="font-bold">{task.title}</h3>
                        <p>{task.description}</p>
                        <p className="text-sm">Status: {task.status}</p>
                        {summaries[task._id] && (
                            <div className="bg-purple-100 border border-purple-300 p-3 mt-3 rounded">
                                <h4 className="font-bold text-purple-800 mb-2">
                                    ✨ AI Generated Summary
                                </h4>

                                <p className="text-gray-800 whitespace-pre-line">
                                    {summaries[task._id]}
                                </p>
                            </div>
                        )}
                        {task.attachment?.url && (
                            <img
                                src={task.attachment.url}
                                alt="Task attachment"
                                className="mt-3 w-48 h-40 object-cover rounded shadow"
                            />
                        )}

                        <button
                            onClick={() => handleEdit(task)}
                            className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 mt-2"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleSummarize(task)}
                            disabled={summarizingId === task._id}
                            className="bg-purple-600 text-white px-3 py-1 rounded mr-2 mt-2 disabled:opacity-50"
                        >
                            {summarizingId === task._id
                                ? "Generating..."
                                : "✨ Summarize with AI"}
                        </button>

                        <button
                            onClick={() => handleDelete(task._id)}
                            className="bg-red-600 text-white px-3 py-1 rounded mt-2"
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default TaskManagement;