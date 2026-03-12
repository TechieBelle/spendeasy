import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="flex flex-col items-center text-center px-6 py-16 max-w-2xl mx-auto gap-6">
      <span className="border border-emerald-500 text-emerald-500 text-sm px-4 py-1 rounded-full">
        ✦ Finances simplified for everyone
      </span>
      <h1 className="text-4xl md:text-5xl font-bold">
        Master Your Money{" "}
        <span className="text-emerald-500 block">Without the Stress</span>
      </h1>
      <p className="text-gray-500 text-base md:text-lg max-w-md">
        SpendEasy is the clean, clutter-free expense tracker designed for people
        who want clarity, not coplex charts. Log your daily spending in seconds
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/dashboard">
          <button className="bg-emerald-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-emerald-600 transition">
            Start Tracking Now
          </button>
        </Link>
        <Link to="/login">
          <button className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg hover:border-emerald-500 hover:text-emerald-500 transition">
            Sign In
          </button>
        </Link>
      </div>
      <img
        src="https://plus.unsplash.com/premium_photo-1742902896861-385d84b0c75b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Hero image"
        className="w-full max-w-lg rounded-2xl shadow-lg mt-6"
      />
    </div>
  );
}
