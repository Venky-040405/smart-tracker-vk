import React from "react";
import Navbar from "../components/Navbar";

const Header = () => {
  return (
    <div>
      <header className="relative flex items-center justify-between bg-gray-800 px-5 py-4 text-white">
        <h1 className="text-xl font-bold">Smart Tracker</h1>
        <Navbar />
      </header>
    </div>
  );
};

export default Header;
