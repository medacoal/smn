import React from "react";

const services = [
  {
    title: "Real Estate & Property Development",
    description:
      "We specialize in real estate acquisition, development, and management, including commercial farms, plantations, landed property, and estate consultancy services.",
  },
  {
    title: "Agriculture & Farming",
    description:
      "From integrated farming to cash crop production, we provide services in poultry, piggery, fisheries, dairy, animal husbandry, and farm produce processing, packaging, and distribution.",
  },
  {
    title: "Manufacturing & Technology",
    description:
      "We manufacture and supply mobile gadgets, tools, and machinery, offering installation, repairs, and ICT services such as hardware/software support, troubleshooting, and system maintenance.",
  },
  {
    title: "Training & Consultancy",
    description:
      "Our team delivers corporate training, e-learning solutions, professional development programs, and management consultancy services for industrial, commercial, and public relations needs.",
  },
  {
    title: "Oil, Gas & Energy",
    description:
      "We operate gas plants, mini stations, and petroleum filling stations, supplying and distributing petroleum products, cooking appliances, and providing logistics for oil and gas.",
  },
  {
    title: "Logistics & Delivery",
    description:
      "We provide reliable parcel, package, and goods delivery services both locally and internationally, including courier and messenger services.",
  },
  {
    title: "Electrical & Electronics",
    description:
      "We deal in the supply and servicing of electrical materials and electronic equipment for both industrial and domestic use.",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 py-16" id="services">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Our Services
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            SMN TECH AND ENGINEERING MULTISERVICE LIMITED delivers solutions
            across engineering, real estate, agriculture, ICT, oil & gas,
            training, and consultancy.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
