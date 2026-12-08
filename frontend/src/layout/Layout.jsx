import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-400 ">
      <Header />
      <main className="flex-1 w-full max-w-3xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
