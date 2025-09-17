import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const TasksContext = createContext();

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const res = await axios.put(
        `${BASE_URL}/tasks/${taskId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? res.data : t))
      );
    } catch (err) {
      console.error("Error updating task status:", err);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`${BASE_URL}/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const updateTask = async (taskId, updatedData) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.put(
      `${BASE_URL}/tasks/${taskId}`,
      updatedData,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // UI update
    setTasks((prev) =>
      prev.map((task) =>
        task._id === taskId ? { ...task, ...res.data } : task
      )
    );
  } catch (error) {
    console.error("Error updating task:", error);
  }
};


  return (
    <TasksContext.Provider
      value={{ tasks, loading, fetchTasks, updateTaskStatus, deleteTask }}
    >
      {children}
    </TasksContext.Provider>
  );
};
