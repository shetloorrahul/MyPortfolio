import React from "react";

import productImg from "../assets/product.png";
import studentImg from "../assets/student.png";
import medicareImg from "../assets/medicare.png";

const projects = [
  {
    id: 1,
    name: "Product Management System",
    technologies: "Java, JDBC, Servlet, JSP, Oracle",
    image: productImg,
    github: "https://github.com/shetloorrahul/ProductManagementSystem",
    description:
      "Backend-based product management system with full CRUD operations using Java, JDBC, JSP, and Oracle database."
  },
  {
    id: 2,
    name: "Student Management System",
    technologies: "Java, Spring Boot, MVC, JDBC, Oracle",
    image: studentImg,
    github: "https://github.com/shetloorrahul/StudentManagementSystem",
    description:
      "Spring Boot MVC application for managing students with registration, update, delete, and view functionalities."
  },
  {
    id: 3,
    name: "MediCare - Hospital Management System",
    technologies: "Spring Boot, Microservices, REST, Oracle",
    image: medicareImg,
    github: "https://github.com/shetloorrahul/MediCare-Hospital-Management",
    description:
      "Microservices-based hospital management system with Doctor and Patient services connected via API Gateway."
  }
];

function Projects() {
  return (
    <div className="bg-black text-white py-20" id="Projects">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 p-6 rounded-lg hover:shadow-lg
              transform transition-transform duration-300 hover:scale-105"
            >
              <img
                src={project.image}
                alt={project.name}
                className="rounded-lg mb-4 w-full h-48 object-contain bg-black"
              />

              <h3 className="text-2xl font-bold mb-2">
                {project.name}
              </h3>

              <p className="text-gray-400 mb-2">
                {project.technologies}
              </p>

              <p className="text-gray-300 mb-4 text-sm">
                {project.description}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-green-400 to-blue-500 px-4 py-2 rounded"
              >
                GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
