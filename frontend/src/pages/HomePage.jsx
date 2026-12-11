import React, { useState } from "react";
import TaskCard from "../components/TaskCard";
import Weeks from "../components/Weeks";
import TodayTask from "../components/TodayTask";
import OverDue from "../components/OverDue";
import TaskForm from "../components/TaskForm";

const HomePage = () => {
  const [shows, setShows] = useState(false);
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const day = new Date().getDay();
  const time = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = new Date().getMonth();
  const date =
    dayNames[day] +
    ", " +
    day +
    " " +
    monthNames[month] +
    " " +
    new Date().getFullYear();

  return (
    <section className="space-y-4">
      {shows == true ? (
        <TaskForm shows={shows} setShows={setShows} />
      ) : (
        <div className="space-y-4">
          <div className="name">
            <h1 className="text-2xl font-bold text-gray-800">
              Good Morning, Venkat
            </h1>
            <h2 className="mb-4 mt-2 text-sm text-gray-500">{date}</h2>
            <div className="rounded-xl bg-gray-800 p-5 flex justify-between items-center">
              <div>
                <h2 className="text-white text-sm font-bold">NEXT UP</h2>
                <h1 className="text-2xl font-bold text-white my-2">Gym</h1>
                <h2 className="text-white text-sm font-semibold">
                  Starts in 25 Min
                </h2>
              </div>
              <div>
                <p className="text-lg font-bold text-white my-2">
                  {new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          </div>
          <div className="tasks">
            <TaskCard />
          </div>
          <div className="weeks">
            <Weeks />
          </div>
          <div className="todaytask">
            <div className="text-lg font-bold text-gray-800">Today's tasks</div>
            <TodayTask />
          </div>
          <div className="overdue">
            <OverDue />
          </div>

          <button
            type="button"
            className="w-full rounded-lg bg-blue-500 px-5 py-3 text-lg font-bold text-white hover:bg-blue-600 md:w-auto"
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
