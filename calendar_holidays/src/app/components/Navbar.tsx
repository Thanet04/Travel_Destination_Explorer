"use client";
import React from "react";

type NavbarProps = {
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"light" | "dark">>;
  language: "TH" | "EN";
  setLanguage: React.Dispatch<React.SetStateAction<"TH" | "EN">>;
};

export default function Navbar({ theme, setTheme, language, setLanguage }: NavbarProps) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md mb-6">
      <h1 className="text-xl font-bold">🌎 Holiday <span className="text-blue-600 dark:text-blue-400">Calendar</span></h1>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="px-4 py-2 rounded-xl border border-gray-200 transition-colors duration-200"
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as "TH" | "EN")}
          className="px-4 py-2 rounded-xl border border-gray-200 transition-colors duration-200 cursor-pointer"
        >
          <option value="TH">ไทย</option>
          <option value="EN">English</option>
        </select>
      </div>
    </nav>
  );
}
