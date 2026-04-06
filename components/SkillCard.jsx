"use client";

import React from "react";

function SkillCard({ icon, title, level }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-lg hover:scale-105 transition-all duration-300">
      
      {/* Top */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-2xl">{icon}</div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
          style={{ width: `${level}%` }}
        ></div>
      </div>

      {/* Percentage */}
      <p className="text-sm text-gray-400 mt-2">{level}%</p>
    </div>
  );
}

export default SkillCard;