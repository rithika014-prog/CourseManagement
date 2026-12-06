import express from "express";

import {
    getUsers,
    addUser,
    getUser,
    updateUser,
    deleteUser,
    registerUser,
    loginUser,
    logoutUser
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public authentication routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// Admin-only routes
router.use(authMiddleware, authorizeRoles("admin"));

// Get all users
router.get("/", getUsers);

// Add user
router.post("/", addUser);

// Get one user
router.get("/:id", getUser);

// Update user
router.put("/:id", updateUser);

// Delete user
router.delete("/:id", deleteUser);

export default router;