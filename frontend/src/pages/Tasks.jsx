import React from "react";
import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";

const Tasks = () => {
  const [shows, setShows] = useState(false);
  const [data, setData] = useState([]);
  const [edit, setEdit] = useState();

  const [All, setAll] = useState(0);
  const [Completed, setCompleted] = useState(5);
  const [Pending, setPending] = useState(3);

  const status = (values) => {
    setAll(values);
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:5000/getTasks", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const tasks = await res.json();
      setData(tasks);
      status(tasks.length);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // Page open aanadhum, form close aanadhum fetch aagum
  useEffect(() => {
    if (!shows) fetchTasks();
  }, [shows]);

  const handleremove = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/removeTask/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Error removing task:", error);
    }
  };

  const handleEdit = (tasks) => {
    setShows(true);
    setEdit(tasks);
  };

  return (
    <section>
      {shows == true ? (
        <TaskForm
          shows={shows}
          setShows={setShows}
          edit={edit}
          setEdit={setEdit}
        />
      ) : (
        <div className="rounded-xl border border-gray-300 bg-white p-4">
          <div className="mb-4 text-2xl font-bold text-gray-800">Tasks</div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <input
                className="w-full rounded-lg border border-gray-300 bg-white p-3 md:w-72"
                type="search"
                name="search"
                id="search"
                placeholder="Search tasks..."
              />
              <label htmlFor="search" className="sr-only">
                Search Task
              </label>
            </div>

            <div className="flex rounded-xl bg-gray-200 p-1">
              <h1 className="flex-1 rounded-lg bg-gray-800 px-4 py-2 text-center text-sm font-semibold text-white">
                All ({All})
              </h1>
              <h1 className="flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold text-gray-800">
                Completed ({Completed})
              </h1>
              <h1 className="flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold text-gray-800">
                Pending ({Pending})
              </h1>
            </div>
          </div>

          <ul className="mt-4 space-y-3">
            {data.map((elements) => (
              <li
                key={elements.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-300 bg-white p-4 font-semibold text-gray-800"
              >
                {elements.title}
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg border border-gray-500 px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-200"
                    onClick={() => handleEdit(elements)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-red-500 px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-red-500 hover:text-white"
                    onClick={() => handleremove(elements.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <button
            className="mt-4 w-full rounded-lg bg-blue-500 px-5 py-3 text-lg font-bold text-white hover:bg-blue-600 md:w-auto"
            onClick={() => setShows(true)}
          >
            Add Task
          </button>
        </div>
      )}
    </section>
  );
};

export default Tasks;
