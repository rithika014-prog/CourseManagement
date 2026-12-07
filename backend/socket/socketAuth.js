import jwt from "jsonwebtoken";
import User from "../models/User.js";

const socketAuth = async (socket, next) => {
    try {
        // Read cookies from the socket connection
        const cookieHeader = socket.handshake.headers.cookie || "";

        // Extract JWT token
        const tokenCookie = cookieHeader
            .split(";")
            .find((cookie) => cookie.trim().startsWith("token="));

        if (!tokenCookie) {
            return next(new Error("Authentication required. Please login."));
        }

        const token = decodeURIComponent(
            tokenCookie.trim().substring("token=".length)
        );

        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find authenticated user
        const user = await User.findById(decoded.id)
            .select("_id name email role");

        if (!user) {
            return next(new Error("User not found"));
        }

        // Attach user information to socket
        socket.user = user;

        next();

    } catch (error) {
        console.error("Socket authentication error:", error);

        next(new Error("Invalid or expired authentication"));
    }
};

export default socketAuth;