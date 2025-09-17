import React, { useContext, useState } from "react";
import { CheckCircle } from "lucide-react";
import { TasksContext } from "../context/Task.context.jsx";

const Completed = () => {
  const { tasks, loading, updateTaskStatus } = useContext(TasksContext);
  const [expandedTask, setExpandedTask] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <p className="text-gray-500 font-medium">Loading completed tasks...</p>
      </div>
    );
  }

  const completedTasks = tasks.filter((task) => task.status === "completed");

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 flex flex-col min-h-[80vh]">
      <h2 className="font-bold text-gray-700 text-lg mb-4 flex items-center justify-between">
        <span>DONE</span>
        <span className="bg-green-200 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
          {completedTasks.length}
        </span>
      </h2>

      <div className="space-y-4 flex-1 overflow-hidden">
        {completedTasks.length > 0 ? (
          completedTasks.map((task) => {
            const isExpanded = expandedTask === task._id;

            return (
              <div
                key={task._id}
                onClick={() => setExpandedTask(isExpanded ? null : task._id)}
                className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-100 transition-all hover:bg-gray-100 hover:shadow-md cursor-pointer"
              >
                <h3 className="font-semibold text-gray-800 mb-1">{task.title}</h3>
                <p
                  className={`text-sm text-gray-600 mb-3 overflow-hidden transition-all ${
                    isExpanded ? "max-h-full" : "max-h-[20px]"
                  }`}
                >
                  {task.description}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span className="font-medium">
                      Assigned to:{" "}
                      <span className="text-gray-700">
                        {task.assignedTo?.name || "Unassigned"}
                      </span>
                    </span>
                  </div>

                  {/* Dropdown for status update */}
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
            );
          })
        ) : (
          <div className="text-center py-8 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No completed tasks</p>
            <p className="text-gray-400 text-sm mt-1">
              Start working on tasks to see them here!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Completed;
