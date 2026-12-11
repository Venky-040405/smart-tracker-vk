import Tasks from "../pages/Tasks";
import { useState, useEffect } from "react";

const TodayTask = () => {
  const [data, setData] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:5000/getTasks", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const tasks = await res.json();
      setData(tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // Page open aanadhum, form close aanadhum fetch aagum
  useEffect(() => {
    fetchTasks();
  }, []);
  return (
    <div className="w-full">
      <ul className="mt-3 space-y-2">
        {data.map((elements) => (
          <li
            key={elements.id}
            className="flex items-center justify-between rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 font-semibold text-gray-800"
          >
            {elements.title}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default TodayTask;
