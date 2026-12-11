import React, { useState } from "react";
import TodayTask from "../components/TodayTask";

const CalendarFull = () => {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState(today.toLocaleDateString("en-CA"));

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  // Make "YYYY-MM-DD" text for a day
  const makeDate = (d) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const todayStr = today.toLocaleDateString("en-CA");
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Calendar</h1>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
          className="rounded-lg border border-gray-500 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-200"
        >
          &lt;
        </button>
        <h2 className="text-lg font-bold text-gray-800">
          {monthNames[month]} {year}
        </h2>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => changeMonth(1)}
          className="rounded-lg border border-gray-500 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-200"
        >
          &gt;
        </button>
      </div>

      <div className="rounded-xl border border-gray-300 bg-white p-3">
        {/* Week day names */}
        <div className="grid grid-cols-7 text-center text-sm font-bold text-gray-700">
          {dayNames.map((n, i) => (
            <span key={i} className="py-1">
              {n}
            </span>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {cells.map((d, i) => {
            if (d === null) return <span key={i} />;

            const ds = makeDate(d);
            const isToday = ds === todayStr;
            const isSelected = ds === selected;

            return (
              <button
                key={i}
                type="button"
                onClick={() => setSelected(ds)}
                className={`h-11 rounded-lg text-base font-semibold ${
                  isSelected
                    ? "bg-gray-800 text-white"
                    : "text-gray-800 hover:bg-gray-200"
                } ${isToday ? "ring-2 ring-blue-500" : ""}`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-center text-gray-700">
        <span className="font-bold text-gray-800">
          {new Date(selected + "T00:00:00").toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </p>

      <div>
        <TodayTask />
      </div>
    </section>
  );
};

export default CalendarFull;
