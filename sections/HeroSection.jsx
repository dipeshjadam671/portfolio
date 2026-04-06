"use client";

import Image from "next/image";

function HeroSection() {
  return (
    <>
      {/* HERO */}
     <section
  id="home"
  className="relative pt-36 pb-28 bg-[#0B1120] text-white overflow-hidden"
>
  {/* 🌌 Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120] via-[#111827] to-[#0B1120] opacity-90"></div>

  {/* ✨ Floating Glow Circles */}
  <div className="absolute top-20 left-10 w-80 h-80 bg-purple-500/30 blur-3xl rounded-full"></div>
  <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-500/30 blur-3xl rounded-full"></div>
  <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500/20 blur-3xl rounded-full"></div>

  {/* 🌟 Small Particles (stars effect) */}
  <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.08)_1px,_transparent_1px)] [background-size:30px_30px]"></div>

  {/* 🔥 Main Content */}
  <div className="relative max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-16">

    {/* LEFT */}
    <div className="flex-1 text-center md:text-left space-y-6">
      <p className="text-[#94A3B8] text-lg">Hi, I'm</p>

      <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#EC4899] text-transparent bg-clip-text">
        Dipesh Jadam
      </h1>

      <h2 className="text-xl md:text-2xl text-[#E2E8F0] font-semibold">
        Full Stack Developer
      </h2>

      <p className="text-[#94A3B8] max-w-xl mx-auto md:mx-0">
        I build scalable, high-performance web applications using MERN & Next.js.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
        <a
          href="/project"
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#6366F1] to-[#A855F7] hover:scale-105 transition"
        >
          View Projects
        </a>

        <a
          href="/contact"
          className="px-6 py-3 rounded-lg border border-[#6366F1] text-[#6366F1] hover:bg-[#6366F1]/10"
        >
          Hire Me
        </a>
      </div>
    </div>

    {/* RIGHT IMAGE */}
  {/* RIGHT IMAGE */}
<div className="flex-1 flex justify-center items-center relative">

  {/* 🌈 Gradient Glow Aura */}
  <div className="absolute w-[420px] h-[420px] bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 blur-[120px] opacity-40 rounded-full animate-pulse"></div>

  {/* 🔵 Glass Circle Behind */}
  <div className="absolute w-[320px] h-[320px] bg-white/5 backdrop-blur-2xl rounded-full border border-white/10"></div>

  {/* ✨ Floating Shapes (Figma Style) */}
  <div className="absolute top-8 right-12 w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl rotate-45 opacity-70 animate-bounce"></div>

  <div className="absolute bottom-10 left-10 w-5 h-5 bg-blue-400 rounded-full opacity-70 animate-ping"></div>

  <div className="absolute top-1/2 left-0 w-6 h-6 bg-purple-400 rounded-md rotate-12 opacity-60"></div>

  {/* 🖼️ Image Container */}
  <div className="relative z-10 group">
    
    {/* Gradient Border */}
    <div className="p-[3px] rounded-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500">
      
      {/* Glass Card */}
      <div className="bg-[#0B1120] rounded-2xl p-2 backdrop-blur-xl">
        
        <Image
          src="/images/dipesh2.png"
          alt="Profile"
          width={320}
          height={320}
          className="rounded-xl object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
    </div>

    {/* ✨ Glow Shadow */}
    <div className="absolute inset-0 rounded-2xl blur-2xl bg-gradient-to-r from-purple-500 to-blue-500 opacity-20 -z-10"></div>
  </div>
</div>
  </div>

  {/* 🔥 Bottom Curve Effect */}
  <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0B1120] to-transparent"></div>
</section>
    </>
  );
}

export default HeroSection;