import Task from "../models/Task.js";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";
import logger from "../utils/logger.js";

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "course_registration/tasks",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        stream.end(fileBuffer);
    });
};
// get all tasks
// Get tasks based on user role
export const getTasks = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("role");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        let tasks;

        if (user.role === "admin") {
            // Admin can view all tasks
            tasks = await Task.find();
        } else {
            // Member can view only their tasks
            tasks = await Task.find({
                userId: user._id
            });
        }

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
};

// Add task with authenticated user ownership
export const addTask = async (req, res, next) => {
    try {
        let attachment = {};

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            attachment = {
                url: result.secure_url,
                publicId: result.public_id
            };
        }

        const { title, description, status } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            attachment,
            userId: req.user.id
        });
        // Winston audit log
        logger.info("Task Created", {
            userId: req.user.id,
            taskId: task._id,
            taskTitle: task.title,
            action: "CREATE"
        });

        // Live activity notification
        req.app.get("io").emit("workspaceActivity", {
            message: `${task.title} was created`,
            action: "CREATE",
            taskId: task._id,
            userId: req.user.id,
            timestamp: new Date()
        });

        res.status(201).json(task);

    } catch (error) {
        next(error);
    }
};

// Get one task based on user role
export const getTask = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("role");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        let task;

        if (user.role === "admin") {
            task = await Task.findById(req.params.id);
        } else {
            task = await Task.findOne({
                _id: req.params.id,
                userId: user._id
            });
        }

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};

// Update task based on user role
export const updateTask = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("role");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        let task;

        if (user.role === "admin") {
            task = await Task.findById(req.params.id);
        } else {
            task = await Task.findOne({
                _id: req.params.id,
                userId: user._id
            });
        }

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const oldPublicId = task.attachment?.publicId;

        // Update only permitted fields
        const { title, description, status } = req.body;

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (status !== undefined) task.status = status;

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            task.attachment = {
                url: result.secure_url,
                publicId: result.public_id
            };
        }

        await task.save();
        // Winston audit log
        logger.info("Task Updated", {
            userId: req.user.id,
            taskId: task._id,
            taskTitle: task.title,
            action: "UPDATE"
        });

        // Live activity notification
        req.app.get("io").emit("workspaceActivity", {
            message: `${task.title} was updated`,
            action: "UPDATE",
            taskId: task._id,
            userId: req.user.id,
            timestamp: new Date()
        });

        if (req.file && oldPublicId) {
            await cloudinary.uploader.destroy(oldPublicId);
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};

// Delete task based on user role
export const deleteTask = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("role");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        let task;

        if (user.role === "admin") {
            task = await Task.findById(req.params.id);
        } else {
            task = await Task.findOne({
                _id: req.params.id,
                userId: user._id
            });
        }

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        await Task.findByIdAndDelete(task._id);
        // Winston audit log
        logger.info("Task Deleted", {
            userId: req.user.id,
            taskId: task._id,
            taskTitle: task.title,
            action: "DELETE"
        });

        // Live activity notification
        req.app.get("io").emit("workspaceActivity", {
            message: `${task.title} was deleted`,
            action: "DELETE",
            taskId: task._id,
            userId: req.user.id,
            timestamp: new Date()
        });

        if (task.attachment?.publicId) {
            await cloudinary.uploader.destroy(
                task.attachment.publicId
            );
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};