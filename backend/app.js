import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./routes/userRouter.js";
import taskRouter from "./routes/taskRouter.js";
import aiRouter from "./routes/aiRouter.js";


const app = express();

// Read JSON data from request body
app.use(express.json());

app.use(cookieParser());

// Enable CORS
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

// Add security headers
app.use(helmet());

// User API routes
app.use("/api/users", userRouter);

// Task API routes
app.use("/api/tasks", taskRouter);
app.use("/api/ai", aiRouter);

// Simple API route
app.get("/", (req, res) => {
    res.json({
        message: "Backend API is running successfully"
    });
});

// Global error middleware (must be last)
app.use(errorHandler);

export default app;