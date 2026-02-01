import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Left */}
          <div>
            <h3 className="text-2xl font-bold">Rahul Shetloor</h3>
            <p className="text-gray-400">
              Java Full Stack Developer | Spring Boot | React
            </p>
          </div>

          {/* Center - Links */}
          <div className="flex space-x-6">
            <a href="/" className="hover:text-green-400">Home</a>
            <a href="About" className="hover:text-green-400">About</a>
            <a href="Projects" className="hover:text-green-400">Projects</a>
            <a href="Contact" className="hover:text-green-400">Contact</a>
          </div>

          {/* Right - Social */}
          <div className="flex space-x-4 text-xl">
            <a
              href="https://github.com/shetloorrahul"
              target="_blank"
              className="hover:text-green-400"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/rahul-shetloor/"
              target="_blank"
              className="hover:text-green-400"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:shetloorrahul9@gmail.com"
              className="hover:text-green-400"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Rahul Shetloor. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
