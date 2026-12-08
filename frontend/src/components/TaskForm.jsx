import React, { useEffect, useState } from "react";

const TaskForm = (props) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA")); // inniki date
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [reminder, setReminder] = useState("none");
  const [category, setCategory] = useState("Personal");
  const [error, setError] = useState("");

  // NEW: repeat-ku 3 state
  const [repeat, setRepeat] = useState("none"); // none / daily / weekly / monthly
  const [repeatFor, setRepeatFor] = useState("1"); // maadha count illa "always"
  const [weekDays, setWeekDays] = useState([]); // weekly-ku [1,3,5]

  // NEW: weekly buttons-ku naal peyargal (0 = Sunday)
  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  // NEW: button tap panna naal add / remove aagum
  const toggleDay = (i) => {
    if (weekDays.includes(i)) {
      setWeekDays(weekDays.filter((d) => d !== i)); // remove
    } else {
      setWeekDays([...weekDays, i]); // add
    }
  };

  // 2. Save click pannina idhu run aagum
  const handleSubmit = async (e) => {
    e.preventDefault(); // page reload aagaama thadukkum

    if (title.trim() === "") {
      setError("Task name venum");
      return;
    }

    // NEW: weekly-na kandippa oru naal select pannanum
    if (repeat === "weekly" && weekDays.length === 0) {
      setError("Weekly-ku oru naal-ah select pannunga");
      return;
    }

    // NEW: end date calculate
    let endDate = ""; // "" = mudivey illa illa repeat illa
    if (repeat !== "none" && repeatFor !== "always") {
      const [y, m, d] = date.split("-").map(Number);
      const end = new Date(y, m - 1 + Number(repeatFor), d);
      endDate = end.toLocaleDateString("en-CA"); // YYYY-MM-DD
    }

    const newTask = {
      id: Date.now(),
      title: title,
      date: date,
      time: time,
      note: note,
      reminder: reminder,
      category: category,
      repeat: repeat, // NEW
      endDate: endDate, // NEW
      weekDays: repeat === "weekly" ? weekDays : [], // NEW
      done: false,
    };

    try {
      const res = await fetch("http://localhost:5000/tasksfunc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (!res.ok) {
        setError("Server-la save aagala. Thirumba try pannunga");
        return; // form close aagaadhu
      }
    } catch (err) {
      setError("Server run aagala. Backend start pannunga");
      return;
    }

    // form-ah clear pannum
    setTitle("");
    setTime("");
    setNote("");
    setError("");
    setRepeat("none"); // NEW
    setRepeatFor("1"); // NEW
    setWeekDays([]); // NEW
    props.setShows(false);
    props.setTaskData(true);
  };

  return (
    <section className="border border-gray-300 rounded-lg p-4 bg-gray-100">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold my-4">Add task</h1>
        <button
          type="button"
          className="bg-blue-500 text-white rounded-lg px-4 py-2"
          onClick={() => {
            props.setShows(false);
          }}
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col items-start my-4">
          <label htmlFor="title" className="mr-2">
            Task Name:
          </label>
          <input
            type="text"
            id="title"
            placeholder="Task name"
            className="border rounded px-2 py-1 w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="flex gap-4 my-4">
          <div>
            <label htmlFor="date" className="mr-2">
              Date:
            </label>
            <input
              type="date"
              id="date"
              className="border rounded px-2 py-1"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="time" className="mr-2">
              Time:
            </label>
            <input
              type="time"
              id="time"
              className="border rounded px-2 py-1"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>

        {/* NEW: Repeat dropdown */}
        <div className="my-4">
          <label htmlFor="repeat" className="mr-2">
            Repeat:
          </label>
          <select
            id="repeat"
            className="border rounded px-2 py-1"
            value={repeat}
            onChange={(e) => setRepeat(e.target.value)}
          >
            <option value="none">None</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        {/* NEW: Weekly-na mattum naal buttons kaattum */}
        {repeat === "weekly" && (
          <div className="my-4 flex gap-2">
            {dayNames.map((name, i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleDay(i)}
                className={`h-9 w-9 rounded-full border ${
                  weekDays.includes(i) ? "bg-blue-500 text-white" : "bg-white"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        )}

        {/* NEW: Repeat None illa-na mattum "Repeat for" kaattum */}
        {repeat !== "none" && (
          <div className="my-4">
            <label htmlFor="repeatFor" className="mr-2">
              Repeat for:
            </label>
            <select
              id="repeatFor"
              className="border rounded px-2 py-1"
              value={repeatFor}
              onChange={(e) => setRepeatFor(e.target.value)}
            >
              <option value="1">1 month</option>
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="12">1 year</option>
              <option value="always">Always</option>
            </select>
          </div>
        )}

        <div className="flex flex-col items-start my-4">
          <label htmlFor="note" className="mr-2">
            Note:
          </label>
          <textarea
            id="note"
            placeholder="Note"
            className="border rounded px-2 py-1 w-full"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="my-4">
          <label htmlFor="reminder" className="mr-2">
            Reminder:
          </label>
          <select
            id="reminder"
            className="border rounded px-2 py-1"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
          >
            <option value="none">No reminder</option>
            <option value="0">At time</option>
            <option value="10">10 min before</option>
            <option value="60">1 hour before</option>
          </select>
        </div>

        <div className="my-4">
          <label htmlFor="category" className="mr-2">
            Category:
          </label>
          <select
            id="category"
            className="border rounded px-2 py-1"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Work</option>
            <option>Personal</option>
            <option>Health</option>
            <option>Study</option>
          </select>
        </div>

        {/* Error message */}
        {error && <p className="text-red-600">{error}</p>}

        <div className="mt-4">
          <button
            type="button"
            className="bg-gray-500 text-white rounded-lg px-4 py-2 mr-2"
            onClick={() => {
              props.setShows(false);
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-500 text-white rounded-lg px-4 py-2"
          >
            Save
          </button>
        </div>
      </form>
    </section>
  );
};

export default TaskForm;
