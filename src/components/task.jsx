import React, { useState } from "react";

const Task = (props) => {
  const [showInput, setShowInput] = useState(false);
  const [task, setTask] = useState("");
  // const [tasks, setTasks] = useState([]); // ✅ array

  const day = new Date().toDateString();

  function newTask() {
    setShowInput(true);
  }

  function handleAddTask() {
   if (task.trim() === "") return;

    props.setTasks([...props.tasks, task]); // ✅ correct
    setTask("");
    setShowInput(false);
  }

  return (
    <div className="text-white w-[320px]">

      <div className="flex justify-around items-center rounded-2xl">
        <h1 className="text-4xl font-semibold">Today</h1>
        <p className="pt-3">{day}</p>
      </div>

      <div className="mt-12">
        <button
          onClick={newTask}
          className="bg-blue-600 px-4 py-2 rounded-lg"
        >
          Add Task
        </button>
      </div>

      {showInput && (
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="px-3 py-2 rounded-lg w-full "
          />
          <button
            onClick={handleAddTask}
            className="bg-green-600 px-3 rounded-lg"
          >
            Save
          </button>
        </div>
      )}

      {/* ✅ Render tasks */}
      <div className="mt-4 space-y-2">
        {props.tasks.map((t, index) => (
          <div key={index}  className="bg-gray-800 p-2 rounded">
            {t}
          </div>
        ))}
      </div>

    </div>
  );
};

export default Task;
