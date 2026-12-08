import React from "react";
import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";

const Tasks = () => {
  const [shows, setShows] = useState(false);
  const [taskData, setTaskData] = useState(false);
  const [data, setData] = useState([]);
  const [full, setFull] = useState();

  const [All, setAll] = useState(8);
  const [Completed, setCompleted] = useState(5);
  const [Pending, setPending] = useState(3);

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
    if (taskData) {
      fetchTasks();
      setTaskData(false);
    }
  }, [taskData]);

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

  return (
    <section>
      {shows == true ? (
        <TaskForm
          shows={shows}
          setShows={setShows}
          taskdata={taskData}
          setTaskData={setTaskData}
        />
      ) : (
        <div className="taskpage border border-gray-300 rounded-lg p-4 bg-gray-100 ">
          <div className="font-bold text-2xl text-black-500 my-4">Tasks</div>
          <div className="taskfilter flex justify-between items-center">
            <div className="searchtask">
              <input
                className="border border-gray-300 rounded-lg p-2 bg-gray-200"
                type="search"
                name="search"
                id="search"
                placeholder="Search tasks..."
              />
              <label htmlFor="search" className="ml-2">
                Search Task
              </label>
            </div>

            <div className="filtertab flex justify-between my-4 bg-gray-200 p-2 rounded-lg">
              <h1 className="text-lg text-center mx-3">All ({All})</h1>
              <h1 className="text-lg text-center mx-3">
                Completed ({Completed})
              </h1>
              <h1 className="text-lg text-center mx-3">Pending ({Pending})</h1>
            </div>
          </div>

          <div className="maintask">
            <ul className="tasklist">
              {data.map((elements, index) => {
                return (
                  <li
                    key={elements.id}
                    className="p-5 font-bold text-xl text-white text-center bg-gray-800 my-4 rounded-lg flex justify-between items-center"
                  >
                    {elements.title}
                    <div className="flex justify-center mt-2">
                      <button
                        type="button"
                        className="ml-2 bg-red-500 text-sm text-white rounded-lg px-2 py-1"
                        onClick={() => handleremove(elements.id)}
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        className="ml-2 bg-blue-500 text-sm text-white rounded-lg px-2 py-1"
                      >
                        Edit
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <button
            className="add-button bg-blue-500 text-white rounded-lg px-4 py-2 mt-4"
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
