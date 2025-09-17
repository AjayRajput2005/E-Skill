import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  status: {
    type: String,
    enum: ["to-do","pending", "in-progress", "completed"],
    default: "to-do",
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", 
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", 
    required: true,
  }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
