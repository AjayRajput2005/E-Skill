import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "../context/user.context";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Usertasks = () => {
  const { selectedUserId } = useContext(UserContext);
  const [tasks, setTasks] = useState([]);
  const [statusMap, setStatusMap] = useState({}); 

  useEffect(() => {
    if (!selectedUserId) return;

    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}/tasks/mytask/${selectedUserId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const fetchedTasks = res.data.tasks || [];
        setTasks(fetchedTasks);

       
        const initialStatus = {};
        fetchedTasks.forEach((task) => {
          initialStatus[task._id] = task.status || "pending";
        });
        setStatusMap(initialStatus);

      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };

    fetchTasks();
  }, [selectedUserId]);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${BASE_URL}/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTasks(tasks.filter((task) => task._id !== id));
      const updatedStatus = { ...statusMap };
      delete updatedStatus[id];
      setStatusMap(updatedStatus);

      alert("Task deleted successfully");
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${BASE_URL}/tasks/${id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStatusMap({ ...statusMap, [id]: newStatus });
      alert("Status updated successfully");
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status");
    }
  };

  return (
    <div>
      <h2 className="font-bold text-lg mb-4">User Tasks</h2>
      {tasks.map((task) => (
        <div key={task._id} className="p-3 mb-2 bg-white rounded shadow">
          <h3 className="font-semibold">{task.title}</h3>
          <p>{task.description}</p>

          <label className="text-sm mr-2">Status:</label>
          <select
            value={statusMap[task._id] || "pending"}
            onChange={(e) => handleStatusChange(task._id, e.target.value)}
            className="border p-1 rounded"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <br />
          <button className="border-1">Edit</button> <br />
          <button
            className="border-1 bg-red-500 text-white px-2 py-1 rounded"
            onClick={() => handleDelete(task._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Usertasks;
