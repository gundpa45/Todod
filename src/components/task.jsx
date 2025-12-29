import React, { useState } from "react";

const Task = ({ tasks, setTasks }) => {
  const [showInput, setShowInput] = useState(false);
  const [task, setTask] = useState("");

  const day = new Date().toDateString();

  const deleteTodo = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  const handleAddTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
    setShowInput(false);
  };

  return (
    <div className="w-105">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-semibold">Today</h1>
          <p className="text-sm text-gray-400">{day}</p>
        </div>

        <button
          onClick={() => setShowInput(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
        >
          + Add Task
        </button>
      </div>

      {/* Input */}
      {showInput && (
        <div className="flex gap-2 mb-4">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            className="flex-1 px-3 py-2 border border-gray-200 rounded-xl outline-none"
          />
          <button
            onClick={handleAddTask}
            className="bg-green-500 text-white px-4 rounded-xl"
          >
            Save
          </button>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((t, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-3 flex justify-between items-center hover:shadow-sm cursor-pointer"
          >
            <span>{t}</span>

            <span className="text-gray-300">›</span>
                  <button
            className="bg-[#24cfa6] w-30 h-10 rounded-lg font-semibold hover:shadow-amber-50 active:scale-90"
            onClick={() => deleteTodo(index)}
          >
            delete
          </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Task;
