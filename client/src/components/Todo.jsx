import React, { useContext, useState } from "react";
import { Trash2, Pencil } from "lucide-react"; // Pencil icon import
import { TasksContext } from "../context/Task.context.jsx";
import { useNavigate } from "react-router-dom"; // navigate hook

const Todo = () => {
  const { tasks, loading, updateTaskStatus, deleteTask } = useContext(TasksContext);
  const [expandedTask, setExpandedTask] = useState(null);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <p className="text-gray-500 font-medium">Loading tasks...</p>
      </div>
    );
  }

  const todoTasks = tasks.filter((task) => task.status === "to-do");

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 flex flex-col min-h-[80vh]">
      <h2 className="font-bold text-gray-700 text-lg mb-4 flex items-center justify-between">
        <span>TO DO</span>
        <span className="bg-blue-200 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">
          {todoTasks.length}
        </span>
      </h2>

      <div className="space-y-4 flex-1 overflow-hidden">
        {todoTasks.length > 0 ? (
          todoTasks.map((task) => {
            const isExpanded = expandedTask === task._id;
            return (
              <div
                key={task._id}
                onClick={() => setExpandedTask(isExpanded ? null : task._id)}
                className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-100 transition-all hover:bg-gray-100 hover:shadow-md cursor-pointer"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">{task.title}</h3>
                    <p
                      className={`text-sm text-gray-600 mb-3 transition-all overflow-hidden ${
                        isExpanded ? "max-h-full" : "max-h-[20px]"
                      }`}
                    >
                      {task.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                      <span className="font-medium">
                        Assigned to:{" "}
                        <span className="text-gray-700">{task.assignedTo?.name || "Unassigned"}</span>
                      </span>
                      <select
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                        className="text-xs border rounded px-2 py-1 bg-white cursor-pointer"
                        onClick={(e) => e.stopPropagation()} // prevent expand on dropdown click
                      >
                        <option value="to-do">To Do</option>
                        <option value="pending">In Progress</option>
                        <option value="in-progress">In Review</option>
                        <option value="completed">Done</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-3">
                    {/* Edit Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/create-task/${task._id}`); // navigate with taskId
                      }}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTask(task._id);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No tasks found</p>
            <p className="text-gray-400 text-sm mt-1">Add a new task to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo;
