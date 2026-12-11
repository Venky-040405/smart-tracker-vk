import React from "react";

const ProgressCard = () => {
  return (
    <div className="rounded-xl border border-gray-300 bg-white p-4">
      <div className="text-sm text-gray-500">Today</div>
      <div>
        <span className="text-2xl font-bold text-gray-800">0 Progress</span>
      </div>
      {/* Optional new tag: progress bar. Make w-0 dynamic later */}
      <div className="mt-3 h-2 rounded-full bg-gray-200">
        <div className="h-2 w-0 rounded-full bg-blue-500"></div>
      </div>
    </div>
  );
};

export default ProgressCard;
