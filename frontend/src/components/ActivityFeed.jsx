import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const ActivityFeed = () => {

    const [activities, setActivities] = useState([]);
    const [connectionStatus, setConnectionStatus] = useState("Connecting...");

    useEffect(() => {

        // Connect to authenticated Socket.io server
        const socket = io("http://localhost:5000", {
            withCredentials: true,
            transports: ["websocket", "polling"]
        });

        socket.on("connect", () => {
            setConnectionStatus("Connected");
        });

        socket.on("connect_error", (error) => {
            setConnectionStatus("Authentication failed");
            console.error("Socket connection error:", error.message);
        });

        // Receive live workspace activities
        socket.on("workspaceActivity", (activity) => {

            setActivities((previous) => [
                {
                    ...activity,
                    id: `${activity.taskId}-${activity.timestamp}-${Math.random()}`
                },
                ...previous
            ]);

        });

        socket.on("disconnect", () => {
            setConnectionStatus("Disconnected");
        });

        return () => {
            socket.disconnect();
        };

    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">

            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl">

                    <h1 className="text-3xl font-bold">
                        Live Workspace Activity
                    </h1>

                    <p className="mt-2 text-blue-100">
                        Track workspace activities in real time.
                    </p>

                    <div className="mt-5 flex items-center gap-2">

                        <span className={`h-3 w-3 rounded-full ${
                            connectionStatus === "Connected"
                                ? "bg-green-400"
                                : "bg-red-400"
                        }`}></span>

                        <span className="text-sm font-medium">
                            {connectionStatus}
                        </span>

                    </div>

                </div>

                {/* Activity List */}
                <div className="rounded-3xl bg-white p-6 shadow-lg">

                    <h2 className="mb-6 text-xl font-bold text-gray-800">
                        Recent Activities
                    </h2>

                    {activities.length === 0 ? (

                        <div className="rounded-2xl bg-gray-50 p-10 text-center">

                            <div className="mb-3 text-5xl">
                                📡
                            </div>

                            <h3 className="font-semibold text-gray-700">
                                No activities yet
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                New workspace activities will appear here instantly.
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-4">

                            {activities.map((activity) => (

                                <div
                                    key={activity.id}
                                    className="flex items-start gap-4 rounded-2xl border border-gray-100 p-4 transition hover:bg-blue-50"
                                >

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xl">
                                        {activity.action === "CREATE"
                                            ? "➕"
                                            : activity.action === "UPDATE"
                                            ? "✏️"
                                            : "🗑️"}
                                    </div>

                                    <div className="flex-1">

                                        <p className="font-semibold text-gray-800">
                                            {activity.message}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {new Date(activity.timestamp).toLocaleString()}
                                        </p>

                                    </div>

                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                        {activity.action}
                                    </span>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default ActivityFeed;