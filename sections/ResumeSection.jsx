"use client";

import React from "react";
import { FileDown } from "lucide-react";

function ResumeSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center px-4 pt-24 pb-16bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] text-white overflow-hidden">

      {/* 🌌 Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-purple-500/30 blur-[150px] top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-500/30 blur-[150px] bottom-[-100px] right-[-100px]"></div>

      {/* 📄 Resume Card */}
      <div className="relative w-full max-w-4xl mx-auto">

        {/* Glow Border */}
        <div className="p-[2px] rounded-3xl bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#EC4899]">

          {/* Glass Card */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

            {/* 📜 Scrollable Image Resume */}
            <div className="h-[75vh] overflow-y-auto flex justify-center bg-gradient-to-r from-[#272888] via-[#4f207c] to-[#901e57] p-4">

              <img
                src="/images/resume.png"
                alt="resume"
                className="w-full max-w-3xl object-contain "
              />

            </div>
          </div>
        </div>

        {/* Glow Shadow */}
        <div className="absolute inset-0 rounded-3xl blur-3xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-20 -z-10"></div>
      </div>

      {/* ⬇️ Download Button */}
      <div className="mt-10">
        <a
          href="/images/resume.png"
          download
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105"
        >
          {/* Gradient */}
          <span className="absolute inset-0 bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#EC4899] opacity-90 group-hover:opacity-100"></span>

          {/* Glow */}
          <span className="absolute inset-0 blur-2xl bg-gradient-to-r from-[#6366F1] to-[#A855F7] opacity-40 group-hover:opacity-60"></span>

          {/* Content */}
          <FileDown className="relative z-10" size={20} />
          <span className="relative z-10 tracking-wide">
            Download Resume
          </span>
        </a>
      </div>
    </section>
  );
}

export default ResumeSection;