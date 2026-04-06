"use client";

import React from "react";
import SkillCard from "../components/SkillCard";

import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiJavascript, SiTypescript,SiExpress } from "react-icons/si";
import { SiRedux, SiReactrouter, SiTailwindcss, SiBootstrap,SiPostman, SiGithub } from "react-icons/si";

function SkillSection() {
  const skills = [
  { title: "React", icon: <FaReact className="text-cyan-400" />, level: 90 },
  { title: "Next.js", icon: <SiNextdotjs className="text-white" />, level: 85 },
  { title: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: 80 },
  { title: "MongoDB", icon: <SiMongodb className="text-green-400" />, level: 75 },
  { title: "Express.js", icon: <SiExpress className="text-green-500" />, level: 80 },

  { title: "JavaScript", icon: <SiJavascript className="text-yellow-400" />, level: 90 },
  { title: "TypeScript", icon: <SiTypescript className="text-blue-400" />, level: 85 },

  { title: "HTML", icon: <FaHtml5 className="text-orange-500" />, level: 95 },
  { title: "CSS", icon: <FaCss3Alt className="text-blue-500" />, level: 90 },

  // ✅ NEW SKILLS
  { title: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" />, level: 95 },
  { title: "Bootstrap", icon: <SiBootstrap className="text-purple-500" />, level: 85 },
  { title: "Redux Toolkit", icon: <SiRedux className="text-purple-400" />, level: 85 },
  { title: "React Router Dom", icon: <SiReactrouter className="text-pink-400" />, level: 90 },
  { title: "TanStack Query", icon: <SiJavascript className="text-red-400" />, level: 80 },
  { title: "Git & GitHub", icon: <SiGithub className="text-gray-400" />, level: 85 },
  { title: "Postman", icon: <SiPostman className="text-orange-400" />, level: 80 },
];

  return (
    <section className="relative min-h-screen px-6 py-20 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b] text-white overflow-hidden">
      
      {/* Glow Background */}
      <div className="absolute w-72 h-72 bg-purple-500/30 blur-[120px] top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-500/30 blur-[120px] bottom-10 right-10"></div>

      <div className="max-w-6xl mx-auto relative">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Skills
          </span>
        </h2>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              title={skill.title}
              icon={skill.icon}
              level={skill.level}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillSection;