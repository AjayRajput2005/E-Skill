import React, { useEffect, useState } from "react";
import axios from "axios";
import Panel from "../components/Panel";
import { useContext } from "react";
import { TasksContext } from "../context/Task.context.jsx";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const DashBoard = ({ setUsertaskid }) => {
  const [role, setRole] = useState("");
  const { tasks,  updateTaskStatus , fetchTasks} = useContext(TasksContext);

  

useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) return;

  axios.get(`${BASE_URL}/users/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
      setRole(res.data.role);
      fetchTasks();
    })
    .catch((err) => console.log(err));
    
}, []);

  return (
    <div className="flex  justify-between">
  {role === "admin" ? (
    <div className="white h-screen w-full">
      {/* <AllUserShow /> */}
     
      {/* <Usertasks />  */}
      <Panel/> 
      
      
      
    </div>
  ) : (
   
    <div className="bg-blue-400 h-screen w-full overflow-y-scroll p-4">
      <h2 className="font-bold text-lg mb-4">My Tasks</h2>
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <div
            key={task._id}
            className="p-3 mb-2 bg-white rounded shadow"
          >
            <h3 className="font-semibold">{task.title}</h3>
            <p>{task.description}</p>
            <span className="text-xs text-gray-500">
              Status: {task.status}:{<select
                          value={task.status}
                          onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                          className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full cursor-pointer"
                        >
                          <option value="to-do">Todo</option>
                          <option value="pending">In-progress</option>
                          <option value="in-progress">In-Review</option>
                          <option value="completed">Completed</option>
                        </select>
}
            </span>
          </div>
        ))
      ) : (
        <p>No tasks assigned.</p>
      )}
    </div>
  )}
</div>

  );
};

export default DashBoard;
