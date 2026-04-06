"use client";

import React from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0F172A]/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-bold bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#EC4899] text-transparent bg-clip-text">
          Dipesh
        </h1>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-[#E2E8F0] text-sm">
          <Link href="/" className="hover:text-[#6366F1] transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-[#6366F1] transition">
            About
          </Link>
          <Link href="/project" className="hover:text-[#6366F1] transition">
            Projects
          </Link>
          <Link href="/resume" className="hover:text-[#6366F1] transition">
            Resume
          </Link>
          <Link href="/contact" className="hover:text-[#6366F1] transition">
            Contact
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Theme Toggle (UI only) */}
          {/* <button className="p-2 rounded-full bg-[#1E293B] hover:bg-[#6366F1]/20 transition">
            <Moon size={18} className="text-[#E2E8F0]" />
          </button> */}

          {/* CTA Button */}
          <a
            href="/contact"
            className="hidden md:block px-4 py-2 rounded-lg bg-[#22C55E] text-white text-sm hover:bg-[#16A34A] transition"
          >
            Hire Me
          </a>

        </div>
      </div>
    </header>
  );
}

export default Navbar;