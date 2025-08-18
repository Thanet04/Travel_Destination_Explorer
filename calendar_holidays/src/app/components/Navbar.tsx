"use client";
import React from "react";

export default function Navbar({ theme, setTheme, language, setLanguage }: any) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b shadow-sm mb-6">
      <h1 className="text-xl font-bold">🌎 Holiday Calendar</h1>
      <div className="flex items-center gap-4">
        {/* Toggle Theme */}
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="px-3 py-1 rounded-lg border shadow"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* Toggle Language */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="px-3 py-1 border rounded-lg"
        >
          <option value="US">English (US)</option>
          <option value="TH">ไทย (TH)</option>
        </select>
      </div>
    </nav>
  );
}
