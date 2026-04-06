import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#020617] text-[#94A3B8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left - Name */}
          <h2 className="text-xl font-semibold text-[#E2E8F0]">
            Dipesh
          </h2>

          {/* Center - Navigation */}
          <ul className="flex gap-6 text-sm">
            <li className="hover:text-[#6366F1] cursor-pointer">Home</li>
            <li className="hover:text-[#6366F1] cursor-pointer">About</li>
            <li className="hover:text-[#6366F1] cursor-pointer">Projects</li>
            <li className="hover:text-[#6366F1] cursor-pointer">Contact</li>
          </ul>
         

          {/* Right - Social Icons */}
          <div className="flex gap-4 text-lg">
            <a
              href="https://github.com/dipeshjadam671"
              target="_blank"
              className="hover:text-[#6366F1] transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/dipeshjadam671"
              target="_blank"
              className="hover:text-[#6366F1] transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:dipeshjadam671@gmail.com"
              className="hover:text-[#22C55E] transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-6"></div>

        {/* Bottom Section */}
        <div className="text-center text-sm">
          © {new Date().getFullYear()} Dipesh. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;