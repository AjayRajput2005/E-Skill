import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
  token: {
     type: String 
    },
  assignedTasks: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Task" 
    },
}, { timestamps: true });

export default mongoose.model("User", userSchema);

