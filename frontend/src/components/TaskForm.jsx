import React, { useEffect, useState } from "react";

const TaskForm = (props) => {
  const t = props.edit; // null = Add mode

  const [title, setTitle] = useState(t?.title || "");
  const [date, setDate] = useState(
    t?.date || new Date().toLocaleDateString("en-CA"),
  );
  const [time, setTime] = useState(t?.time || "");
  const [note, setNote] = useState(t?.note || "");
  const [reminder, setReminder] = useState(t?.reminder || "none");
  const [category, setCategory] = useState(t?.category || "Personal");
  const [error, setError] = useState("");

  const [repeat, setRepeat] = useState(t?.repeat || "none");
  const [repeatFor, setRepeatFor] = useState(t?.repeatFor || "1");
  const [weekDays, setWeekDays] = useState(t?.weekDays || []);
  const field =
    "w-full rounded-lg border border-gray-500 bg-white px-3 py-3 text-base text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500";
  const label = "mb-1 block text-sm font-semibold text-gray-800";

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
      id: t ? t.id : Date.now(),
      title: title,
      date: date,
      time: time,
      note: note,
      reminder: reminder,
      category: category,
      repeat: repeat, // NEW
      endDate: endDate, // NEW
      weekDays: repeat === "weekly" ? weekDays : [], // NEW
      done: t ? t.done : false,
    };

    const url = t
      ? `http://localhost:5000/update/${t.id}`
      : "http://localhost:5000/tasksfunc"; // unga existing Add URL-ah vainga
    const method = t ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method: method,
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
  };

  return (
    <section className="rounded-xl border border-gray-300 bg-white p-5">
      <div className="flex items-center justify-between">
        <h1 className="my-2 text-2xl font-bold text-gray-800">
          {t ? "Edit task" : "Add task"}
        </h1>
        <button
          type="button"
          className="rounded-lg border border-gray-500 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-200"
          onClick={() => {
            props.setShows(false);
          }}
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="my-4">
          <label htmlFor="title" className={label}>
            Task Name
          </label>
          <input
            type="text"
            id="title"
            placeholder="What do you need to do?"
            className={field}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="my-4 flex gap-4">
          <div className="flex-1">
            <label htmlFor="date" className={label}>
              Date
            </label>
            <input
              type="date"
              id="date"
              className={field}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label htmlFor="time" className={label}>
              Time
            </label>
            <input
              type="time"
              id="time"
              className={field}
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>

        {/* Repeat dropdown */}
        <div className="my-4">
          <label htmlFor="repeat" className={label}>
            Repeat
          </label>
          <select
            id="repeat"
            className={field}
            value={repeat}
            onChange={(e) => setRepeat(e.target.value)}
          >
            <option value="none">None</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        {/* Weekly day buttons */}
        {repeat === "weekly" && (
          <div className="my-4 flex gap-2">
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
        )}

        {/* Repeat for */}
        {repeat !== "none" && (
          <div className="my-4">
            <label htmlFor="repeatFor" className={label}>
              Repeat for
            </label>
            <select
              id="repeatFor"
              className={field}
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

        <div className="my-4">
          <label htmlFor="note" className={label}>
            Note
          </label>
          <textarea
            id="note"
            rows={3}
            placeholder="Add details (optional)"
            className={field}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="my-4 flex gap-4">
          <div className="flex-1">
            <label htmlFor="reminder" className={label}>
              Reminder
            </label>
            <select
              id="reminder"
              className={field}
              value={reminder}
              onChange={(e) => setReminder(e.target.value)}
            >
              <option value="none">No reminder</option>
              <option value="0">At time</option>
              <option value="10">10 min before</option>
              <option value="60">1 hour before</option>
            </select>
          </div>
          <div className="flex-1">
            <label htmlFor="category" className={label}>
              Category
            </label>
            <select
              id="category"
              className={field}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Work</option>
              <option>Personal</option>
              <option>Health</option>
              <option>Study</option>
            </select>
          </div>
        </div>

        {/* Error message */}
        {error && <p className="text-sm font-semibold text-red-500">{error}</p>}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="flex-1 rounded-lg border border-gray-500 px-4 py-3 font-semibold text-gray-800 hover:bg-gray-200"
            onClick={() => {
              props.setShows(false);
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-lg bg-blue-500 px-4 py-3 text-lg font-bold text-white hover:bg-blue-600"
          >
            {t ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default TaskForm;
