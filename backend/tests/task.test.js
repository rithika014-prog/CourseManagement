import dotenv from "dotenv";
import mongoose from "mongoose";
import request from "supertest";
import jwt from "jsonwebtoken";

import {
    beforeAll,
    afterAll,
    describe,
    test,
    expect,
    jest
} from "@jest/globals";

import app from "../app.js";
import User from "../models/User.js";
import Task from "../models/Task.js";

dotenv.config();

let token;
let taskId;

const testEmail = "tasktester@example.com";

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_TEST_URI);

    // Create a test user
    await User.deleteOne({ email: testEmail });

    const user = await User.create({
        name: "Task Tester",
        email: testEmail,
        password: "Test@123",
        role: "member"
    });

    // Generate JWT token
    token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
    );

    // Mock Socket.io for testing
    app.set("io", {
        emit: jest.fn()
    });
});

afterAll(async () => {
    await Task.deleteMany({ userId: token ? jwt.verify(token, process.env.JWT_SECRET).id : null });
    await User.deleteOne({ email: testEmail });
    await mongoose.disconnect();
});

describe("Task CRUD Routes", () => {

    test("Should create a new task", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .set("Cookie", `token=${token}`)
            .send({
                title: "Jest Testing Task",
                description: "Testing task creation",
                status: "Pending"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.title).toBe("Jest Testing Task");

        taskId = response.body._id;
    });

    test("Should get all tasks", async () => {
        const response = await request(app)
            .get("/api/tasks")
            .set("Cookie", `token=${token}`);

        expect(response.statusCode).toBe(200);
    });

    test("Should get a single task", async () => {
        const response = await request(app)
            .get(`/api/tasks/${taskId}`)
            .set("Cookie", `token=${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.title).toBe("Jest Testing Task");
    });

    test("Should update a task", async () => {
        const response = await request(app)
            .put(`/api/tasks/${taskId}`)
            .set("Cookie", `token=${token}`)
            .send({
                title: "Updated Jest Task",
                description: "Task updated successfully",
                status: "Completed"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.title).toBe("Updated Jest Task");
    });

    test("Should delete a task", async () => {
        const response = await request(app)
            .delete(`/api/tasks/${taskId}`)
            .set("Cookie", `token=${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Task deleted successfully");
    });

});