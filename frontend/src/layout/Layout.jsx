import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <main className="flex-1 w-full max-w-3xl mx-auto p-4 pb-24 md:pb-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
