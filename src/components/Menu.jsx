import React from "react";

const Menu = () => {
  return (
    <div className="flex flex-col w-[320px] bg-stone-300 rounded-3xl p-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold">Menu</h2>
        <label className="sr-only" htmlFor="search">Search</label>
        <input
          id="search"
          type="text"
          placeholder="Search"
          name="search"
          className="mt-3 w-full px-3 py-2 rounded-lg outline-none"
        />
      </div>

      {/* Tasks */}
      <div className="pt-10">
        <h3 className="font-semibold mb-2">Tasks</h3>
        <ol className="flex flex-col gap-1 text-sm">
          <li className="cursor-pointer hover:text-blue-600">Upcoming</li>
          <li className="cursor-pointer hover:text-blue-600">Today</li>
          <li className="cursor-pointer hover:text-blue-600">Calendar</li>
          <li className="cursor-pointer hover:text-blue-600">Sticky Wall</li>
        </ol>
      </div>

      {/* Lists */}
      <div className="pt-10">
        <h3 className="font-semibold mb-2">Lists</h3>
        <ol className="flex gap-3 text-sm">
          <li className="cursor-pointer hover:text-blue-600">Personal</li>
          <li className="cursor-pointer hover:text-blue-600">Work</li>
          <li className="cursor-pointer hover:text-blue-600">List 1</li>
        </ol>
      </div>

      {/* Tags */}
      <div className="pt-10">
        <h3 className="font-semibold mb-2">Tags</h3>
        <ul className="flex gap-3 text-sm">
          <li className="cursor-pointer hover:text-blue-600">Tag 1</li>
          <li className="cursor-pointer hover:text-blue-600">Tag 2</li>
          <li className="cursor-pointer text-blue-600">+ Tag</li>
        </ul>
      </div>
    </div>
  );
};

export default Menu;
