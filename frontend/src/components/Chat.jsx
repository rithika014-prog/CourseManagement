import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

const Chat = () => {

    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [connectionStatus, setConnectionStatus] = useState("Connecting...");
    const [error, setError] = useState("");

    const messagesEndRef = useRef(null);

    // Connect to Socket.io
    useEffect(() => {

        const newSocket = io("http://localhost:5000", {
            withCredentials: true,
            transports: ["websocket", "polling"]
        });

        setSocket(newSocket);

        newSocket.on("connect", () => {
            setConnectionStatus("Connected");
        });

        newSocket.on("connect_error", (error) => {
            setConnectionStatus("Connection failed");
            console.error(error.message);
        });

        // Receive new messages
        newSocket.on("newMessage", (newMessage) => {
            setMessages((previous) => [...previous, newMessage]);
        });

        // Receive chat errors
        newSocket.on("chatError", (data) => {
            setError(data.message);
        });

        newSocket.on("disconnect", () => {
            setConnectionStatus("Disconnected");
        });

        return () => {
            newSocket.disconnect();
        };

    }, []);

    // Automatically scroll to latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    // Send message
    const sendMessage = (e) => {
        e.preventDefault();

        if (!message.trim() || !socket) {
            return;
        }

        setError("");

        socket.emit("sendMessage", {
            message: message.trim()
        });

        setMessage("");
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">

            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-6 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-700 p-8 text-white shadow-xl">

                    <div className="flex items-center justify-between flex-wrap gap-4">

                        <div>
                            <h1 className="text-3xl font-bold">
                                Workspace Chat 💬
                            </h1>

                            <p className="mt-2 text-indigo-100">
                                Communicate with your workspace members in real time.
                            </p>
                        </div>

                        <div className="rounded-xl bg-white/20 px-4 py-2 text-sm">
                            ● {connectionStatus}
                        </div>

                    </div>

                </div>

                {/* Chat Container */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-xl">

                    {/* Chat Heading */}
                    <div className="border-b border-gray-100 p-5">

                        <h2 className="text-lg font-bold text-gray-800">
                            Team Messages
                        </h2>

                        <p className="text-sm text-gray-500">
                            Messages appear instantly.
                        </p>

                    </div>

                    {/* Messages */}
                    <div className="h-[450px] space-y-4 overflow-y-auto bg-gray-50 p-6">

                        {messages.length === 0 ? (

                            <div className="flex h-full flex-col items-center justify-center text-center">

                                <div className="mb-4 text-6xl">
                                    💬
                                </div>

                                <h3 className="font-bold text-gray-700">
                                    No messages yet
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Start a conversation with your team!
                                </p>

                            </div>

                        ) : (

                            messages.map((item) => (

                                <div
                                    key={item._id}
                                    className="max-w-[85%] rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                                >

                                    <div className="mb-2 flex items-center justify-between gap-4">

                                        <span className="font-bold text-indigo-700">
                                            {item.senderName}
                                        </span>

                                        <span className="text-xs text-gray-400">
                                            {new Date(item.createdAt).toLocaleTimeString()}
                                        </span>

                                    </div>

                                    <p className="break-words text-sm text-gray-700">
                                        {item.message}
                                    </p>

                                </div>

                            ))

                        )}

                        <div ref={messagesEndRef} />

                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="px-5 pt-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Message Input */}
                    <form
                        onSubmit={sendMessage}
                        className="flex gap-3 border-t border-gray-100 p-5"
                    >

                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type your message..."
                            maxLength={1000}
                            className="flex-1 rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                        <button
                            type="submit"
                            disabled={!message.trim() || connectionStatus !== "Connected"}
                            className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Send ➤
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default Chat;