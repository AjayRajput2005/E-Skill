import express from "express";
import { createTask, deleteTask, getAllTasks, getUserTasks, updateTask, updateTaskStatus } from "../controller/task.controller.js";
import { auth , isAdmin} from "../middleware/middleware.js";


const router = express.Router();

// Admin: create task
router.post("/", auth, isAdmin, createTask);

// Admin: get all tasks
router.get("/", auth, isAdmin, getAllTasks);

// User: get my tasks
router.get("/mytask/:id", auth, getUserTasks);

// User/Admin: update status
router.put("/:id/status", auth, updateTaskStatus);

router.put("/:id", auth, updateTask);

router.delete("/:id", auth, isAdmin, deleteTask);

export default router;
