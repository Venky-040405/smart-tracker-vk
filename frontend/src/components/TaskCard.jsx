import React from "react";
import SteaksCard from "./SteaksCard";
import ProgressCard from "./ProgressCard";

const TaskCard = () => {
  return (
    <div className="task-card bg-gray-100 mt-5 p-4 rounded-lg shadow-lg relative flex-col justify-center items-center border border-gray-300">
      <h3 className="text-lg font-bold ">Tasks</h3>
      <div className="relative flex justify-between items-center gap-4">
        <SteaksCard />
        <ProgressCard />
      </div>
    </div>
  );
};

export default TaskCard;
