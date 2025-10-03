import React from "react";
import logo from "../images/logo.png";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10 py-12">
      {/* Left: copy */}
      <div className="flex-1">
        <p className="text-sm text-gray-500 uppercase mb-2">SMN TECH & ENGINEERING</p>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Engineering solutions, technology services{" "}
          <span className="text-smnPurple">for industry-scale needs</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl">
          Integrated engineering, technical services and digital solutions across construction,
          utilities and industrial sectors. We deliver on-time, on-budget, reliable results.
        </p>

        <div className="mt-6 flex gap-4">
          <a href="#contact" className="bg-smnPurple text-black px-5 py-3 rounded-md shadow ">
            Contact Us
          </a>
          <a href="#services" className="text-smnPurple px-5 py-3 rounded-md border border-gray-200 hover:bg-gray-50">
            Our Services
          </a>
        </div>
      </div>

      {/* Right: logo / big box */}
      <div className="flex-1 flex justify-center">
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center">
          <img src={logo} alt="SMN Logo" className="w-36 h-auto mb-4" />
          <h3 className="text-lg font-semibold">SMN TECH AND ENGINEERING MULTISERVICE LIMITED</h3>
          <p className="text-sm text-gray-500 text-center mt-2">
            Trusted partner for engineering, project management and tech services.
          </p>
          <div className="mt-6 w-full">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-gray-50 rounded-md text-center">
                <div className="text-sm font-semibold">Consulting</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-md text-center">
                <div className="text-sm font-semibold">Engineering</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-md text-center">
                <div className="text-sm font-semibold">Maintenance</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-md text-center">
                <div className="text-sm font-semibold">Tech Services</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
