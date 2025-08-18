"use client";
import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import Navbar from "../components/Navbar";

export default function Main() {
  const [country, setCountry] = useState("TH");
  const [year, setYear] = useState(new Date().getFullYear());
  const [language, setLanguage] = useState("TH");
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("calendar");
  const [theme, setTheme] = useState("light");

  const years = Array.from({ length: 6 }, (_, i) => 2023 + i);

  const fetchHolidays = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://calendarific.com/api/v2/holidays?api_key=Bj7CkwPT9FLO8WOYNKGt5wCX5osfwsXF&country=${country}&year=${year}&language=${language}`
      );
      const data = await res.json();
      setHolidays(
        (data?.response?.holidays || []).map((h: any) => ({
          title: h.name,
          date: h.date.iso,
          description: h.description,
        }))
      );
    } catch (err) {
      console.error("Error fetching holidays:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHolidays();
  };

  return (
    <div
      className={
        theme === "dark"
          ? "bg-gray-900 text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      }
    >
      {/* Navbar */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
      />

      <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-3 justify-center"
        >
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value.toUpperCase())}
            placeholder="ใส่รหัสประเทศ (เช่น TH, US, JP)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ค้นหา
          </button>
        </form>

        {/* Switch View Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setViewMode("calendar")}
            className={`px-4 py-2 rounded-lg shadow ${
              viewMode === "calendar"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            ปฏิทิน
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-4 py-2 rounded-lg shadow ${
              viewMode === "list"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            รายการ
          </button>
        </div>

        {/* Results */}
        {loading ? (
          <p className="text-center text-gray-500">⏳ กำลังโหลด...</p>
        ) : (
          <>
            {viewMode === "calendar" ? (
              <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                events={holidays}
                height="auto"
              />
            ) : (
              <div className="mt-6 grid gap-4">
                {holidays.length > 0 ? (
                  holidays.map((h: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 border rounded-xl shadow-sm bg-white dark:bg-gray-800"
                    >
                      <h2 className="font-bold text-lg text-gray-800 dark:text-gray-200">{h.title}</h2>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {h.date}
                      </p>
                      <p className="text-gray-800 dark:text-gray-200">
                        {h.description}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500">ไม่มีข้อมูลวันหยุด</p>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
