"use client";
import React, { useEffect, useRef } from "react";

type NavbarProps = {
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"light" | "dark">>;
  language: "TH" | "EN";
  setLanguage: React.Dispatch<React.SetStateAction<"TH" | "EN">>;
};

export default function Navbar({ theme, setTheme, language, setLanguage }: NavbarProps) {
  const [open, setOpen] = React.useState(false);
  const ref = useRef<HTMLDivElement>(null); 

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md mb-6">
      <h1 className="text-xl font-bold">🌎 Holiday <span className="text-blue-600 dark:text-blue-400">Calendar</span></h1>
      <div className="flex items-center gap-3">
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="px-4 py-2 rounded-xl border border-gray-200 transition-colors duration-200" >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>

        <div className="relative inline-block" ref={ref}>
          <button onClick={() => setOpen(!open)}
            className={`font-medium rounded-lg text-sm px-5 py-2.5 inline-flex items-center transition-colors duration-200 border
              ${theme === "light"
                ? "bg-white text-black hover:bg-gray-100 border-gray-400"
                : "bg-gray-800 text-white hover:bg-gray-700 border-white"
              }`} type="button" >
            {language === "TH" ? "ไทย" : "English"}
            <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6" >
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
            </svg>
          </button>

          {open && (
            <div className={`z-10 absolute mt-1 rounded-lg shadow-sm transition-colors duration-200
                ${theme === "light" ? "bg-white text-gray-700 border " : "bg-gray-700 text-gray-200"}
              `} >
              <ul className="py-2 text-sm">
                <li>
                  <button className={`w-full text-left px-4 py-2 transition-colors duration-200
                      ${theme === "light" ? "hover:bg-gray-100" : "hover:bg-gray-600"}`}
                    onClick={() => { setLanguage("TH"); setOpen(false); }} >
                    ไทย
                  </button>
                </li>
                <li>
                  <button className={`w-full text-left px-4 py-2 transition-colors duration-200
                      ${theme === "light" ? "hover:bg-gray-100" : "hover:bg-gray-600"}`}
                    onClick={() => { setLanguage("EN"); setOpen(false); }} >
                    English
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
