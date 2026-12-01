import express from "express";
import helmet from "helmet";
import cors from "cors";

import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./routes/userRouter.js";
import taskRouter from "./routes/taskRouter.js";


const app = express();

// Read JSON data from request body
app.use(express.json());

// Enable CORS
app.use(cors());

// Add security headers
app.use(helmet());

// User API routes
app.use("/api/users", userRouter);

// Task API routes
app.use("/api/tasks", taskRouter);

// Simple API route
app.get("/", (req, res) => {
    res.json({
        message: "Backend API is running successfully"
    });
});

// Global error middleware (must be last)
app.use(errorHandler);

export default app;