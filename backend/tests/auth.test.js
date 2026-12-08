import dotenv from "dotenv";
import mongoose from "mongoose";
import request from "supertest";
import { beforeAll, afterAll, describe, test, expect } from "@jest/globals";

import app from "../app.js";
import User from "../models/User.js";

dotenv.config();

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_TEST_URI, {
        serverSelectionTimeoutMS: 10000
    });
    await User.deleteMany({});
},15000);

afterAll(async () => {
    await User.deleteMany({});
    await mongoose.disconnect();
});

describe("Authentication Routes", () => {

    // Test 1: Successful registration
    test("Should register a new user", async () => {
        const response = await request(app)
            .post("/api/users/register")
            .send({
                name: "Test User",
                email: "testuser@example.com",
                password: "Test@123"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Registration successful");
        expect(response.body.user.email).toBe("testuser@example.com");
        expect(response.body.user.password).toBeUndefined();
    });

    // Test 2: Missing registration fields
    test("Should reject registration with missing fields", async () => {
        const response = await request(app)
            .post("/api/users/register")
            .send({
                name: "Test User"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("All fields are required");
    });

    // Test 3: Duplicate email
    test("Should reject duplicate email registration", async () => {
        const response = await request(app)
            .post("/api/users/register")
            .send({
                name: "Another User",
                email: "testuser@example.com",
                password: "Test@123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Email already registered");
    });

    // Test 4: Successful login
    test("Should login with valid credentials", async () => {
        const response = await request(app)
            .post("/api/users/login")
            .send({
                email: "testuser@example.com",
                password: "Test@123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Login successful");
        expect(response.headers["set-cookie"]).toBeDefined();
        expect(response.headers["set-cookie"][0]).toContain("token=");
    });

    // Test 5: Invalid login
    test("Should reject login with incorrect password", async () => {
        const response = await request(app)
            .post("/api/users/login")
            .send({
                email: "testuser@example.com",
                password: "WrongPassword"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe("Invalid email or password");
    });

    // Test 6: Logout
    test("Should logout successfully", async () => {
        const response = await request(app)
            .post("/api/users/logout");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Logout successful");
        expect(response.headers["set-cookie"]).toBeDefined();
    });

});