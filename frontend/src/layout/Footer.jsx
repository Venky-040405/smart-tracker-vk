import React from "react";
import FooterBar from "../components/FooterBar.jsx";
const Footer = () => {
  return (
    <section className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-300 bg-white md:hidden">
      <FooterBar />
    </section>
  );
};

export default Footer;
