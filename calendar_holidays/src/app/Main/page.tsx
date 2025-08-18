"use client";
import React, { useState } from "react";

export default function Main() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ตรงนี้คุณสามารถเชื่อม API หรือ filter ข้อมูลได้
    console.log("ค้นหา:", keyword, "หมวดหมู่:", category);
  };

  return (
    <div className="w-full mx-auto px-4 py-10 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">
        🌎 Event Dashboard
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2 mb-4">
        {/* ช่องค้นหา */}
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="ค้นหา Event"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* เลือกหมวดหมู่ */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">ทั้งหมด</option>
          <option value="concert">คอนเสิร์ต</option>
          <option value="seminar">สัมมนา</option>
          <option value="festival">เทศกาล</option>
          <option value="sport">กีฬา</option>
        </select>

        {/* ปุ่มค้นหา */}
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          ค้นหา
        </button>
      </form>
    </div>
  );
}
