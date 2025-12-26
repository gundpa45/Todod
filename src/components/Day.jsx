import React from "react";

const Day = ({ tasks }) => {
  const selectedTask = tasks[0]; // temporary (UI only)

  return (
    <div className="w-90 font-semibold bg-[#F9FAFB] rounded-2xl p-6 flex flex-col justify-between">
      
      {/* Top Section */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Task</h2>

        {!selectedTask ? (
          <p className="text-sm text-gray-400">
            Select a task to see details
          </p>
        ) : (
          <>
            {/* Task Title */}
            <p className="text-sm mb-4 text-gray-800">
              {selectedTask}
            </p>

            {/* Description */}
            <div className="mb-5">
              <h3 className="text-xs font-semibold text-gray-500 mb-1">
                Description
              </h3>
              <p className="text-sm text-gray-400">
                No description added
              </p>
            </div>

            {/* List */}
            <div className="mb-5">
              <h3 className="text-xs font-semibold text-gray-500 mb-1">
                List
              </h3>
              <select className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none">
                <option>Personal</option>
                <option>Work</option>
              </select>
            </div>

            {/* Due Date */}
            <div className="mb-5">
              <h3 className="text-xs font-semibold text-gray-500 mb-1">
                Due date
              </h3>
              <input
                type="date"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none"
              />
            </div>

            {/* Tags */}
            <div className="mb-5">
              <h3 className="text-xs font-semibold text-gray-500 mb-2">
                Tags
              </h3>

              <div className="flex gap-2 flex-wrap">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
                  Tag 1
                </span>
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                  Tag 2
                </span>
                <span className="text-blue-500 text-xs cursor-pointer">
                  + Add Tag
                </span>
              </div>
            </div>

            {/* Subtasks */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 mb-2">
                Subtasks
              </h3>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" />
                <span>Subtask</span>
              </div>

              <p className="text-blue-500 text-xs mt-2 cursor-pointer">
                + Add New Subtask
              </p>
            </div>
          </>
        )}
      </div>

      {/* Bottom Buttons */}
      <div className="flex justify-between gap-3 mt-6">
        <button className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-xl text-sm">
          Delete Task
        </button>

        <button className="flex-1 bg-yellow-400 text-white py-2 rounded-xl text-sm hover:bg-yellow-500">
          Save changes
        </button>
      </div>

    </div>
  );
};

export default Day;
