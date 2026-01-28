"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <nav className="fixed -top-14 left-0 right-0 z-50 flex justify-center py-2 px-4 hover:top-0 transition-all duration-300">
      <div className="w-full max-w-6xl flex justify-between items-center px-8 py-2 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl hover:bg-black/50 transition-colors duration-300">
        {/* Logo Section */}
        <Link href="/" className="flex items-center">
          <div>
            <div className="bg-linear-to-br from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent text-3xl font-bold py-1">
              TAIL
            </div>
          </div>
          <span className="text-xl font-semibold text-white/90 group-hover:text-white transition-colors duration-300 py-1">
            Work
          </span>
        </Link>

        {/* Navigation Links */}
        <ul className="flex items-center gap-1">
          {["Playground", "Pricing"].map((item) => (
            <Link
              href={item === "Playground" ? "/playground" : "/pricing"}
              key={item}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative px-6 py-2 text-white/80 font-medium transition-all duration-300 hover:text-white"
            >
              <span className="relative z-10">{item}</span>
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-400 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{
                  transform: hoveredItem === item ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "left",
                }}
              />
            </Link>
          ))}
        </ul>

        {/* Auth Buttons */}
        <ul className="flex items-center gap-3">
          <Link href="/auth">
            <li
              onMouseEnter={() => setHoveredItem("Login")}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative px-6 py-2 rounded-lg font-medium transition-all duration-300 cursor-pointer text-white/80 hover:text-white hover:bg-white/10"
            >
              <span className="relative z-10">Login</span>
            </li>
          </Link>
          <Link href="/auth">
            <li
              onMouseEnter={() => setHoveredItem("Sign Up")}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative px-6 py-2 rounded-lg font-medium transition-all duration-300 cursor-pointer bg-linear-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50 hover:shadow-blue-500/75 hover:scale-105"
            >
              <span className="relative z-10">Sign Up</span>
              <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-cyan-600 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10" />
            </li>
          </Link>
        </ul>
      </div>
    </nav>
  );
}
