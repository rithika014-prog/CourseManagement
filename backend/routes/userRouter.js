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

const router = express.Router();

// Authentication routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// get all users
router.get("/", getUsers);

// add user
router.post("/", addUser);

// get one user
router.get("/:id", getUser);

// update user
router.put("/:id", updateUser);

// delete user
router.delete("/:id", deleteUser);

export default router;