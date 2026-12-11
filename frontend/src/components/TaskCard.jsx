import React from "react";
import SteaksCard from "./SteaksCard";
import ProgressCard from "./ProgressCard";

const TaskCard = () => {
  return (
    <div>
      <h3 className="sr-only">Tasks</h3>
      <div className="grid grid-cols-2 gap-4">
        <SteaksCard />
        <ProgressCard />
      </div>
    </div>
  );
};

export default TaskCard;
