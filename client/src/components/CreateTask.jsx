import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { TasksContext } from "../context/Task.context.jsx";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const CreateTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const { fetchTasks } = useContext(TasksContext);
  const { taskId } = useParams(); // 🔑 Edit mode ke liye taskId

  // ✅ Fetch users
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");

      const res = await axios.get(`${BASE_URL}/users/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(res.data.user);
    } catch (error) {
      console.error("Fetch users error:", error);
    }
  };

  // ✅ Agar edit mode hai toh task ki details fetch karo
  const fetchTaskDetails = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${BASE_URL}/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const task = res.data;
      setTitle(task.title);
      setDescription(task.description);
      setAssignedTo(task.assignedTo?._id || "");
    } catch (error) {
      console.error("Fetch task details error:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
    if (taskId) fetchTaskDetails();
  }, [taskId]);

  // ✅ Create / Update Task
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");

      const taskData = { title, description, assignedTo };

      let res;
      if (taskId) {
        // 🔄 Update Task
        res = await axios.put(`${BASE_URL}/tasks/${taskId}`, taskData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        // ➕ Create Task
        res = await axios.post(`${BASE_URL}/tasks/`, taskData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      if (res.status === 200 || res.status === 201) {
        fetchTasks();
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Task submit error:", error);
      alert(error.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <section className="pt-4 w-full fixed bg-cover bg-center text-sm pb-44">
      <form
        onSubmit={handleSubmit}
        className="pt-4 flex flex-col items-center text-sm"
      >
        <h1 className="text-4xl font-semibold text-slate-700 pb-4">
          {taskId ? "Edit Task" : "Create a Task"}
        </h1>

        {/* Title */}
        <div className="w-[350px] md:w-[700px]">
          <label className="text-black/70">Title</label>
          <input
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Description */}
        <div className="mt-6 w-[350px] md:w-[700px]">
          <label className="text-black/70">Description</label>
          <textarea
            className="w-full mt-2 p-2 h-25 border border-gray-500/30 rounded resize-none outline-none focus:border-indigo-300"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Assigned To */}
        <div className="mt-6 w-[350px] md:w-[700px]">
          <label className="text-black/70">Assigned To</label>
          <select
            className="w-full mt-2 p-2 h-12 border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            required
          >
            <option value="">Select User</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="mt-5 bg-indigo-600 text-white h-12 w-56 px-4 rounded active:scale-95 transition"
        >
          {taskId ? "Update Task" : "Create Task"}
        </button>
      </form>
    </section>
  );
};

export default CreateTask;
