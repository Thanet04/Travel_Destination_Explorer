"use client";
import React from "react";

export default function Navbar({ theme, setTheme, language, setLanguage }: any) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-sm mb-6">
      <h1 className="text-xl font-bold">🌎 Holiday Calendar</h1>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="px-3 py-1 rounded-lg border shadow"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="px-3 py-1 rounded-lg border shadow"
        >
          <option value="TH">ไทย</option>
          <option value="EN">English</option>
        </select>

      </div>
    </nav>
  );
}
