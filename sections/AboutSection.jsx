"use client";

import React from "react";
import { User, Code, Briefcase } from "lucide-react";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiMongodb } from "react-icons/si";

function AboutSection() {
  const skills = [
    {
      name: "React",
      icon: (
        <FaReact className="text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
      ),
    },
    {
      name: "Next.js",
      icon: <SiNextdotjs className="text-white" />,
    },
    {
      name: "Node.js",
      icon: (
        <FaNodeJs className="text-green-500 drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]" />
      ),
    },
    {
      name: "MongoDB",
      icon: (
        <SiMongodb className="text-green-400 drop-shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
      ),
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] text-white overflow-hidden">
      
      {/* 🌌 Glow Background */}
      <div className="absolute w-72 h-72 bg-purple-500/30 blur-[120px] top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-500/30 blur-[120px] bottom-10 right-10"></div>

      <div className="relative max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        
        {/* 🖼️ LEFT IMAGE (Figma Style) */}
        <div className="flex justify-center items-center relative">

          {/* Glow Aura */}
          <div className="absolute w-[350px] h-[350px] bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#EC4899] blur-[120px] opacity-40 rounded-full"></div>

          {/* Glass Circle */}
          <div className="absolute w-[280px] h-[280px] bg-white/5 backdrop-blur-2xl rounded-full border border-white/10"></div>

          {/* Floating Shapes */}
          <div className="absolute top-8 right-10 w-6 h-6 bg-pink-500 rounded-md rotate-45 opacity-70"></div>
          <div className="absolute bottom-8 left-10 w-4 h-4 bg-purple-400 rounded-full opacity-70"></div>
          <div className="absolute top-1/2 left-0 w-5 h-5 bg-blue-400 rounded-md rotate-12 opacity-60"></div>

          {/* Image */}
          <div className="relative z-10 group">
            <div className="p-[3px] rounded-2xl bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#EC4899]">
              
              <div className="bg-[#0f172a] rounded-2xl p-2 backdrop-blur-xl">
                <img
                  src="/images/dipesh2.png"
                  alt="profile"
                  className="w-72 rounded-xl object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Glow Shadow */}
            <div className="absolute inset-0 rounded-2xl blur-2xl bg-gradient-to-r from-[#6366F1] to-[#A855F7] opacity-20 -z-10"></div>
          </div>
        </div>

        {/* 📄 RIGHT CONTENT */}
        <div>
          
          {/* Heading */}
          <div className="flex items-center gap-3 mb-4">
            <User className="text-purple-400" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Me
              </span>
            </h2>
          </div>

          {/* Intro */}
          <p className="text-gray-300 leading-relaxed mb-4 flex items-start gap-2">
            <Code size={18} className="mt-1 text-blue-400" />
            I'm a passionate developer skilled in building modern web applications with focus on performance and UI/UX.
          </p>

          {/* Experience */}
          <p className="text-gray-300 leading-relaxed mb-6 flex items-start gap-2">
            <Briefcase size={18} className="mt-1 text-purple-400" />
            Currently working as a MERN Stack developer, building scalable and user-friendly applications.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-4 mb-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                <span className="text-lg">{skill.icon}</span>
                <span className="text-sm">{skill.name}</span>
              </div>
            ))}
          </div>

          {/* Extra */}
          <p className="text-gray-400">
            My goal is to become a proficient full stack developer and create impactful applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;