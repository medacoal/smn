import React from "react";

const services = [
  { title: "Civil Engineering", desc: "Design, inspection & project management." },
  { title: "Mechanical Services", desc: "Maintenance and installation" },
  { title: "Electrical Works", desc: "Power systems & automation" },
  { title: "Consulting", desc: "Technical & safety consulting" },
];

export default function Features() {
  return (
    <section id="services" className="py-8">
      <h2 className="text-2xl font-bold mb-6">Our Services</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {services.map((s) => (
          <div key={s.title} className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
