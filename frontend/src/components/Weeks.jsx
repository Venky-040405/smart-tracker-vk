import React, { useState } from "react";

const Weeks = () => {
  const [weekDays, setWeekDays] = useState([]);
  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  // NEW: button tap panna naal add / remove aagum
  const toggleDay = (i) => {
    if (weekDays.includes(i)) {
      setWeekDays(weekDays.filter((d) => d !== i)); // remove
    } else {
      setWeekDays([...weekDays, i]); // add
    }
  };

  return (
    <div className="flex-col items-center justify-between rounded-xl border border-gray-300 bg-white p-4">
      <span className="text-sm text-gray-500">last 7 days</span>
      <div className="my-4 flex gap-2 items-center justify-between">
        {dayNames.map((name, i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggleDay(i)}
            className={`h-10 w-10 rounded-full border border-gray-500 text-sm font-semibold ${
              weekDays.includes(i)
                ? "bg-gray-800 text-white"
                : "bg-white text-gray-800"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Weeks;
