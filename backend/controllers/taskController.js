import Task from "../models/Task.js";
import cloudinary from "../config/cloudinary.js";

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
export const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find();

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
};
// add task
export const addTask = async (req, res, next) => {
    try {
        let attachment = {};

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            const deleteFromCloudinary = async (publicId) => {
                if (publicId) {
                    await cloudinary.uploader.destroy(publicId);
                }
            };

            attachment = {
                url: result.secure_url,
                publicId: result.public_id
            };
        }

        const task = await Task.create({
            ...req.body,
            attachment
        });

        res.status(201).json(task);

    } catch (error) {
        next(error);
    }
};
// get one task
export const getTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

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
// update task
export const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const oldPublicId = task.attachment?.publicId;

        Object.assign(task, req.body);

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            task.attachment = {
                url: result.secure_url,
                publicId: result.public_id
            };
        }

        await task.save();

        // Delete previous image after successful update
        if (req.file && oldPublicId) {
            await deleteFromCloudinary(oldPublicId);
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};
// delete task
export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        await Task.findByIdAndDelete(req.params.id);

        if (task.attachment?.publicId) {
            await deleteFromCloudinary(task.attachment.publicId);
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};