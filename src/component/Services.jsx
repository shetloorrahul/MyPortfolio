import React from "react";
import { FaCode, FaDatabase, FaServer, FaPaintBrush } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "Building responsive and interactive user interfaces using React, Tailwind CSS, and modern JavaScript.",
    icon: <FaPaintBrush />,
  },
  {
    id: 2,
    title: "Backend Development",
    description:
      "Developing secure and scalable backend services using Java, Spring Boot, REST APIs, and Microservices.",
    icon: <FaServer />,
  },
  {
    id: 3,
    title: "Database Management",
    description:
      "Designing and managing databases using MySQL, Oracle, and Hibernate/JPA for efficient data handling.",
    icon: <FaDatabase />,
  },
  {
    id: 4,
    title: "Full Stack Applications",
    description:
      "End-to-end application development from UI to backend integration and deployment.",
    icon: <FaCode />,
  },
];

function Services() {
  return (
    <div className="bg-black text-white py-20" id="Services">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">What I Do</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-gray-800 p-6 rounded-lg hover:shadow-lg
              transform transition-transform duration-300 hover:scale-105"
            >
              <div className="text-4xl text-green-400 mb-4">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2">
                {service.title}
              </h3>
              <p className="text-gray-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
