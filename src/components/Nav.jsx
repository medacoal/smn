import React from "react";
import logo from "../images/logo.png";

export default function Nav() {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="SMN Logo" className="h-15 w-auto" />
          <div>
            <div className="text-lg font-semibold">SMN TECH AND ENGINEERING</div>
            <div className="text-base text-gray-500">Multiservice Limited</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-lg">
          <a href="#services" className="hover:text-smnPurple">Services</a>
          <a href="#about" className="hover:text-smnPurple">About</a>
          <a href="#contact" className="hover:text-smnPurple">Contact</a>
          <a href="#get-started" className="bg-smnPurple text-white px-4 py-2 rounded-md hover:bg-[#5139e0]">Get a Quote</a>
        </div>

        {/* Mobile menu icon (simple placeholder) */}
        <div className="md:hidden text-sm">
          <button className="px-3 py-2 bg-gray-100 rounded-md">Menu</button>
        </div>
      </div>
    </nav>
  );
}
