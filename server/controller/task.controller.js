import Task from "../model/task.model.js";
import User from "../model/user.model.js";

// Create Task (Admin only)
export const createTask = async (req, res) => {
  try {
    console.log("Body:", req.body);
    console.log("User:", req.user);

    const { title, description, assignedTo } = req.body;
    const task = await Task.create({
      title,
      description,
      assignedTo,
      createdBy: req.user._id, // yaha dikkat ho sakti hai agar req.user undefined hai
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("Error in createTask:", error.message);
    res.status(500).json({ error: error.message });
  }
};


// admin see all tasks
// admin see all tasks
export const getAllTasks = async (req, res) => {
  try {
    // yaha role check
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// user see task only
export const getUserTasks = async (req, res) => {
  try {
    const userId = req.params.id; // id from route
    const tasks = await Task.find({ assignedTo: userId })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//  Update Task Status User and Admin
export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = status || task.status;
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


