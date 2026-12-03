import express from "express";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    getTasks,
    addTask,
    getTask,
    updateTask,
    deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

// get all tasks
router.get("/", getTasks);

// add task
router.post("/", upload.single("attachment"), addTask);

// get one task
router.get("/:id", getTask);

// update task
router.put("/:id", upload.single("attachment"), updateTask);

// delete task
router.delete("/:id", deleteTask);

export default router;