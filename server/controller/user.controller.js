import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Task from "../model/task.model.js";

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Registered new User and admin
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const alreadyExistsUser = await User.findOne({ email });
    if (alreadyExistsUser) return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,      
      role: role || "user",
    });
  
    const token = generateToken(user._id);

    // find tasks assigned to this new user (should be 0 initially)
    const tasks = await Task.find({ assignedTo: user._id }).populate("assignedTo", "name email");

    console.log(tasks);
    

    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,        
        role: user.role,
      },
      token,
      tasks,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Login User and admin
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = generateToken(user._id);

    const tasks = await Task.find({ assignedTo: user._id }).populate("assignedTo", "name email");

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      tasks,
      token, 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const user = await User.find({ role: "user" });

    const tasks = await Task.find({ assignedTo: req.user._id });

    res.json({ user, tasks });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Get User Profile
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    // 🟢 is user ke assigned tasks nikaalo
    const tasks = await Task.find({ assignedTo: req.user._id });

    res.json({
      role: user.role,
      user,
      tasks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
