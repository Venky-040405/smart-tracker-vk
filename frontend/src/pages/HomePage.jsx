import React, { useState } from "react";
import TaskCard from "../components/TaskCard";
import Weeks from "../components/Weeks";
import TodayTask from "../components/TodayTask";
import OverDue from "../components/OverDue";
import TaskForm from "../components/TaskForm";

const HomePage = () => {
  const [shows, setShows] = useState(false);
  return (
    <section className="home-page border border-gray-300 rounded-lg p-4 bg-gray-100">
      {shows == true ? (
        <TaskForm shows={shows} setShows={setShows} />
      ) : (
        <div>
          <div className="name">
            <h1 className="text-2xl font-bold my-4">Good Morning, Venkat</h1>
            <h2 className="text-lg ml-2 mb-4">Thu, 26 Oct 2026</h2>
            <h2 className="text-lg ml-2 p-20 text-center bg-gray-800 text-white rounded-lg">
              "Next up : Gym in 25 Min"
            </h2>
          </div>
          <div className="tasks ">
            <TaskCard />
          </div>
          <div className="weeks">
            <Weeks />
          </div>
          <div className="todaytask">
            <TodayTask />
          </div>
          <div className="overdue">
            <OverDue />
          </div>

          <button
            type="button"
            className="bg-blue-500 py-2 px-4 mt-5 font-bold rounded hover:bg-blue-700 text-white"
            onClick={() => setShows(true)}
          >
            + Add Task
          </button>
        </div>
      )}
    </section>
  );
};

export default HomePage;
