import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = [
    { to: "/", label: "Home" },
    { to: "/tasks", label: "Tasks" },
    { to: "/calendar", label: "Calendar" },
    { to: "/stats", label: "Stats" },
  ];

  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded hover:bg-gray-700 ${
      isActive ? "bg-gray-700 font-semibold" : ""
    }`;

  return (
    <nav>
      {/* Menu button: visible only on small screens */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="md:hidden p-2 rounded hover:bg-gray-700"
      >
        {open ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Links: dropdown on phone, row on laptop */}
      <ul
        className={`
          ${open ? "block" : "hidden"}
          absolute left-0 right-0 top-full bg-gray-800 p-2 z-50
          md:static md:flex md:gap-2 md:p-0 md:bg-transparent
        `}
      >
        {links.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
