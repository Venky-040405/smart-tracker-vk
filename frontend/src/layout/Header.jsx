import React from "react";
import Navbar from "../components/Navbar";

const Header = () => {
  return (
    <div>
      <header className="relative flex justify-between items-center p-4 bg-gray-800 text-white">
        <div>
          <h1>Smart Tracker</h1>
        </div>
        <div>
          <Navbar />
        </div>
      </header>
    </div>
  );
};

export default Header;
