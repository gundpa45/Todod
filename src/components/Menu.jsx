import React from "react";

const Menu = () => {
  return (
    // ROOT: height locked to parent, overflow controlled
    <div className="w-65 h-full bg-[#F5F6F8] rounded-2xl p-4 flex flex-col overflow-hidden">
      
      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-hidden pr-1">

        {/* HEADER */}
        <h2 className="text-lg font-semibold mb-1">Menu</h2>

        <input
          type="text"
          placeholder="Search"
          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none mb-6"
        />

        {/* TASKS */}
        <div className="space-y-0.5 mb-0.5">
          <h3 className="text-[11px] font-semibold text-gray-400 uppercase mb-1">
            Tasks
          </h3>

          <ul className=" text-sm">
            <li className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white cursor-pointer">
              <span>Upcoming</span>
              <span className="text-xs text-gray-400">12</span>
            </li>

            <li className="flex justify-between items-center px-3 py-2 rounded-lg bg-white font-medium">
              <span>Today</span>
              <span className="text-xs text-gray-400">5</span>
            </li>

            <li className="px-3 py-2 rounded-lg hover:bg-white cursor-pointer">
              Calendar
            </li>

            <li className="px-3 py-2 rounded-lg hover:bg-white cursor-pointer">
              Sticky Wall
            </li>
          </ul>
        </div>

        {/* LISTS */}
        <div className="mb-2">
          <h3 className="text-[11px] font-semibold text-gray-400 uppercase ">
            Lists
          </h3>

          <ul className="space-y-0.5 text-sm">
            <li className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                <span>Personal</span>
              </div>
              <span className="text-xs text-gray-400">5</span>
            </li>

            <li className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                <span>Work</span>
              </div>
              <span className="text-xs text-gray-400">8</span>
            </li>

            <li className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                <span>List 1</span>
              </div>
              <span className="text-xs text-gray-400">5</span>
            </li>

            <li className="px-3 py-2 text-blue-500 text-sm cursor-pointer">
              + Add New List
            </li>
          </ul>
        </div>

        {/* TAGS */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-400 uppercase mb-1">
            Tags
          </h3>

          <div className="flex gap-2 flex-wrap">
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
              Tag 1
            </span>
            <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs">
              Tag 2
            </span>
            <span className="text-blue-500 text-xs cursor-pointer">
              + Add Tag
            </span>
          </div>
        </div>

      </div>

      {/* FIXED BOTTOM */}
      <div className="pt-1 mt-1 border-t border-gray-200 text-sm text-gray-500 space-y-2">
        <div className="cursor-pointer hover:text-gray-700">
          Settings
        </div>
        <div className="cursor-pointer hover:text-gray-700">
          Sign out
        </div>
      </div>

    </div>
  );
};

export default Menu;
