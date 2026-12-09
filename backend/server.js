import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import { createServer } from "http";
import { Server } from "socket.io";
import socketAuth from "./socket/socketAuth.js";
import ChatMessage from "./models/ChatMessage.js";
import logger from "./utils/logger.js";

dotenv.config();

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    // Create HTTP server
    const server = createServer(app);

    // Initialize Socket.io
    const io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL || "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    // Authenticate every Socket.io connection
    io.use(socketAuth);

    // Make Socket.io available to Express routes
    app.set("io", io);

    // Handle socket connections
    io.on("connection", (socket) => {
        console.log(
            `User connected: ${socket.user.name} (${socket.id})`
        );

        // Join authenticated workspace
        socket.join("workspace");
        // Handle incoming chat messages
        socket.on("sendMessage", async (data) => {
            try {
                const messageText = data?.message?.trim();

                // Validate message
                if (!messageText || messageText.length > 1000) {
                    return socket.emit("chatError", {
                        message: "Message must contain 1–1000 characters."
                    });
                }

                // Save message in MongoDB
                const newMessage = await ChatMessage.create({
                    senderId: socket.user._id,
                    senderName: socket.user.name,
                    message: messageText
                });

                // Winston audit log
                logger.info("Chat Message Sent", {
                    userId: socket.user._id,
                    messageId: newMessage._id,
                    action: "CHAT_MESSAGE"
                });

                // Send message to all workspace users
                io.to("workspace").emit("newMessage", {
                    _id: newMessage._id,
                    senderId: socket.user._id,
                    senderName: socket.user.name,
                    message: newMessage.message,
                    createdAt: newMessage.createdAt
                });

            } catch (error) {
                logger.error("Chat message failed", {
                    userId: socket.user._id,
                    error: error.message
                });

                socket.emit("chatError", {
                    message: "Unable to send message."
                });
            }
        });

        socket.on("disconnect", () => {
            console.log(`User disconnected: ${socket.user.name}`);
        });
    });

    server.listen(PORT, () => {
        console.log(`Server running on Port ${PORT}`);
    });
};

startServer();