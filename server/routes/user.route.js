import express from "express";
import { auth , isAdmin} from "../middleware/middleware.js";
import { deleteUser, getAllUsers, getUserProfile, loginUser, registerUser } from "../controller/user.controller.js";

const router = express.Router();

// Registered new user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Get logged-in user profile
router.get("/profile", auth, getUserProfile);

//delete user
router.delete("/:id", auth, isAdmin, deleteUser);

router.get("/", auth, isAdmin, getAllUsers);

export default router;
