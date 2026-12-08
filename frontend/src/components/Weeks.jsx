import React from "react";

const Weeks = () => {
  return (
    <div className="weeks-card bg-gray-800 mt-5 p-5 rounded-lg shadow-lg text-white flex justify-between items-center">
      <span>last 7 days</span>
      <input className="p-4" type="checkbox" name="name" id="name" />
      <input className="p-4" type="checkbox" name="name" id="name" />
      <input className="p-4" type="checkbox" name="name" id="name" />
      <input className="p-4" type="checkbox" name="name" id="name" />
      <input className="p-4" type="checkbox" name="name" id="name" />
      <input className="p-4" type="checkbox" name="name" id="name" />
      <input className="p-4" type="checkbox" name="name" id="name" />
    </div>
  );
};

export default Weeks;
