import React from "react";
import smnlogo from "../images/logo.png"; // adjust path if needed

export default function About() {
  return (
    <section className="bg-white py-16" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left: Logo / Image */}
        <div className="flex-shrink-0">
          <img
            src={smnlogo}
            alt="SMN Tech and Engineering Multiservice Limited"
            className="w-40 h-40 object-contain mx-auto lg:mx-0"
          />
        </div>

        {/* Right: Text */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Us
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            <strong>SMN TECH AND ENGINEERING MULTISERVICE LIMITED</strong> is a
            dynamic and diversified company committed to delivering excellence
            across multiple industries. Our core services span **real estate,
            agriculture, technology, manufacturing, oil & gas, training,
            consultancy, and logistics.**
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            We focus on **innovation, integrity, and sustainability** in every
            project we undertake — from property development and farm
            plantations to ICT services, mobile technology solutions, and oil &
            gas operations.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Our vision is to provide world-class solutions that empower
            businesses and individuals, driving growth and creating value in
            every sector we operate.
          </p>
        </div>
      </div>
    </section>
  );
}
