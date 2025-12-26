import React, { useState } from "react";
import Menu from "./components/Menu";
import Task from "./components/Task";
import Day from "./components/Day";

const App = () => {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="bg-[#EEF2ED] min-h-screen p-6">
      <div className="bg-white rounded-3xl shadow-lg flex gap-6 justify-between p-6 h-[90vh]">
        <Menu />
        <Task tasks={tasks} setTasks={setTasks} />
        <Day tasks={tasks} />
      </div>
    </div>
  );
};

export default App;
