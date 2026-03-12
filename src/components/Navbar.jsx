import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
          S
        </div>
        <span className="text-emerald-500 font-bold text-xl">SpendEasy</span>
      </div>
      <div className="flex items-center gap-6">
        
        <a href="#" className="text-gray-600 hover:text-emerald-500 transition">
          Log In
        </a>
        <button className="bg-emerald-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-emerald-600 transition">
          Get Started Free
        </button>
      </div>
    </nav>
  );
}
