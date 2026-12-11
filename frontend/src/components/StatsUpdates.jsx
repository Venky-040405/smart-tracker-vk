import React, { useState } from "react";

const StatsUpdates = () => {
  const [active, setActive] = useState(true);

  const [stats, setStats] = useState([
    { title: "Completed", status: "78%" },
    { title: "Tasks", status: "27" },
    { title: "Steaks", status: "12" },
  ]);

  const week = [
    { label: "M", count: 4 },
    { label: "T", count: 6 },
    { label: "W", count: 3 },
    { label: "T", count: 6 },
    { label: "F", count: 2 },
    { label: "S", count: 5 },
    { label: "S", count: 3 },
  ];

  const maxCount = Math.max(1, ...week.map((d) => d.count)); // never 0
  const maxHeight = 120; // tallest bar in pixels

  // Above return: fake data
  const categoryData = [
    { name: "Health", count: 12 },
    { name: "Work", count: 8 },
    { name: "Personal", count: 5 },
    { name: "Study", count: 2 },
  ];
  const maxCategory = Math.max(1, ...categoryData.map((c) => c.count));

  return (
    <section>
      <div>
        <h1 className="my-2 text-2xl font-bold text-gray-800">Stats</h1>
      </div>

      <div className="flex rounded-xl bg-gray-200 p-1">
        <h1 className="flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold bg-gray-800 text-white">
          Weeks
        </h1>
        <h1 className="flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold text-gray-800">
          Months
        </h1>
        <h1 className="flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold text-gray-800">
          Year
        </h1>
      </div>

      <div className="my-4">
        <ul className="flex justify-between items-center gap-2">
          {stats.map((elements, index) => {
            return (
              <li
                key={index}
                className="rounded-xl border border-gray-300 bg-white p-4 w-100"
              >
                <div className="text-sm text-gray-500 ">{elements.title}</div>
                <div>
                  <span className="text-3xl font-bold text-gray-800 flex justify-center items-center">
                    {elements.status}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-xl border border-gray-300 bg-white p-4 mb-5">
        <span className="text-sm text-gray-500">last 7 days (tasks done)</span>

        <div className="mt-4 flex items-end gap-2 border-b border-gray-300 pb-2">
          {week.map((d, i) => (
            <div
              key={i}
              className="flex flex-1 flex-col items-center justify-end gap-1"
            >
              <span className="text-sm font-semibold text-gray-800">
                {d.count}
              </span>
              <div
                className={`w-full rounded-t-md ${
                  d.isToday ? "bg-blue-500" : "bg-gray-800"
                }`}
                style={{
                  height: `${Math.max((d.count / maxCount) * maxHeight, 4)}px`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          {week.map((d, i) => (
            <span
              key={i}
              className="flex-1 text-center text-xs font-semibold text-gray-800"
            >
              {d.label}
            </span>
          ))}
        </div>
      </div>

      <div className=" catergory rounded-xl border border-gray-300 bg-white p-4">
        <span className="text-sm text-gray-500">done by category</span>
        <div className="mt-3 space-y-3">
          {categoryData.map((c) => (
            <div key={c.name}>
              <div className="flex justify-between text-sm font-semibold text-gray-800">
                <span>{c.name}</span>
                <span>{c.count}</span>
              </div>
              <div className="mt-1 h-2.5 rounded-full bg-gray-200">
                <div
                  className="h-2.5 rounded-full bg-blue-500"
                  style={{ width: `${(c.count / maxCategory) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsUpdates;
