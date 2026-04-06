"use client";

import React from "react";
// import { ExternalLink, Github } from "lucide-react";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiExpress,  } from "react-icons/si";

function ProjectSection() {
  const projects = [
    {
      title: "Meradhan",
      description:
        "AI-Powered Fixed Income Investment Platform with Real-Time Analytics and Portfolio Management.",
      image: "/images/stock.png",
      tech: [<SiNextdotjs />, <FaReact />, <SiMongodb />, <SiExpress/>],
      live: "https://www.meradhan.co/",
      github: "https://github.com/Dipesh-jadam/meradhan-stock.git",
    },
    {
      title: "E-Commerce App",
      description:
        "Full-featured e-commerce application with authentication and cart.",
      image: "/images/shopsy.png",
      tech: [<FaReact />, <FaNodeJs />, <SiMongodb />, <SiExpress/>],
      live: "https://dipeshjadam671.github.io/ECommerce-Website/",
      github: "https://github.com/dipeshjadam671/ECommerce-Website.git",
    },
    {
      title: "Weather App",
      description:
        "Interactive weather application with real-time data and forecasts.",
      image: "/images/weather.png",
      tech: [<SiNextdotjs />, <FaReact />, <SiMongodb />, <SiExpress/>],
      live: "https://dipeshjadam671.github.io/weatherapp/",
      github: "https://github.com/dipeshjadam671/weatherapp.git",
    },
    {
      title: "CRUD Functionality",
      description:
        "Interactive application with full CRUD operations for managing data.",
      image: "/images/Crud.png",
      tech: [<SiNextdotjs />, <FaReact />, <SiMongodb />, <SiExpress/>],
      live: "https://crud-kl7e.onrender.com/",
      github: "https://github.com/dipeshjadam671/yuvasoft.git",
    },
  ];

  return (
    <section className="relative min-h-screen px-6 py-20 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b] text-white overflow-hidden">
      
      {/* Glow Background */}
      <div className="absolute w-72 h-72 bg-purple-500/30 blur-[120px] top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-500/30 blur-[120px] bottom-10 right-10"></div>

      <div className="max-w-6xl mx-auto relative">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Projects
          </span>
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech Icons */}
                <div className="flex gap-3 mb-4 text-lg">
                  {project.tech.map((icon, i) => (
                    <span
                      key={i}
                      className="text-gray-300 hover:text-white transition"
                    >
                      {icon}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition"
                  >
                    {/* <ExternalLink size={16} /> */}
                    Live
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-white/20 hover:bg-white/10 transition"
                  >
                    {/* <Github size={16} /> */}
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectSection;