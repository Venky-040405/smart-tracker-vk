import React from "react";
import { NavLink } from "react-router-dom";

const FooterBar = () => {
  const Bar = [
    { to: "/", elements: "Home" },
    { to: "/tasks", elements: "Tasks" },
    { to: "/calendar", elements: "Calendar" },
    { to: "/stats", elements: "Stats" },
  ];
  return (
    <nav>
      <ul className="flex">
        {Bar.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `block border-t-4 py-3 text-center text-sm font-bold text-gray-800 ${
                  isActive ? "border-blue-500" : "border-transparent"
                }`
              }
            >
              {item.elements}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default FooterBar;
