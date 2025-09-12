"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import thLocale from "@fullcalendar/core/locales/th";
import Navbar from "../components/Navbar";
import { countries, searchCountries, Country } from "../data/countries";
import { translateHolidays, uiText, calendarButtonText, formatDisplayDate, HolidayItem } from "@/lib/i18n";

export default function Main() {
  const [country, setCountry] = useState("TH");
  const [year, setYear] = useState(new Date().getFullYear());
  const [language, setLanguage] = useState<"TH" | "EN">("TH");
  const [holidays, setHolidays] = useState<HolidayItem[]>([]);
  const [rawHolidays, setRawHolidays] = useState<HolidayItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("calendar");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const years = Array.from({ length: 6 }, (_, i) => 2023 + i);

  // ฟังก์ชันค้นหาประเทศ
  const filteredCountries: Country[] = searchCountries(searchTerm);

  // ฟังก์ชันเลือกประเทศ
  const selectCountry = (countryCode: string, countryName?: string) => {
    setCountry(countryCode);
    setSearchTerm(countryName || "");
    setShowCountryDropdown(false);
  };

  // ปิด dropdown เมื่อคลิกนอก
  const countrySearchRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const handleDocMouseDown = (e: MouseEvent) => {
      if (countrySearchRef.current && !countrySearchRef.current.contains(e.target as Node)) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleDocMouseDown);
    return () => document.removeEventListener("mousedown", handleDocMouseDown);
  }, []);

  // ฟังก์ชัน pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentHolidays = holidays.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(holidays.length / itemsPerPage);

  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const fetchHolidays = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://calendarific.com/api/v2/holidays?api_key=Bj7CkwPT9FLO8WOYNKGt5wCX5osfwsXF&country=${country}&year=${year}`
      );
      const data = await res.json();
      const items: HolidayItem[] = (data?.response?.holidays || []).map((h: { name: string; date: { iso: string }; description: string; }) => ({
        title: h.name,
        date: h.date.iso,
        description: h.description,
      }));
      setRawHolidays(items);
    } catch (err) {
      console.error("Error fetching holidays:", err);
    } finally {
      setLoading(false);
    }
  }, [country, year]);

  useEffect(() => {
    fetchHolidays();
  }, [fetchHolidays]);

  useEffect(() => {
    const updateLanguage = async () => {
      if (rawHolidays.length === 0) return;
      setLoading(true);
      const items = await translateHolidays(rawHolidays, language as "TH" | "EN");
      setHolidays(items);
      setLoading(false);
    };

    updateLanguage();
  }, [language, rawHolidays]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1); 
    fetchHolidays();
  };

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
    <div className={
        theme === "dark"
          ? "bg-gray-900 text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      } >
      <Navbar theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage} />

      <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-6">
        <form onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-3 justify-end" >

           <div ref={countrySearchRef} className="relative country-search">
             <input
               type="text"
               value={searchTerm}
               onChange={(e) => {
                 setSearchTerm(e.target.value);
                 setShowCountryDropdown(true);
               }}
               onFocus={() => setShowCountryDropdown(true)}
               placeholder={loading ? uiText(language).loading : uiText(language).searchCountry}
               onKeyDown={(e) => {
                 if (e.key === "Enter") {
                   e.preventDefault();
                   const list: Country[] = (searchTerm ? filteredCountries : countries);
                   if (list.length > 0) {
                     const c = list[0];
                     selectCountry(c.code, language === "TH" ? c.nameThai : c.name);
                   }
                 } else if (e.key === "Escape") {
                   setShowCountryDropdown(false);
                 }
               }}
               className={`
                px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64
                ${theme === "light"
                  ? "bg-white text-black placeholder-gray-400 border-gray-300"
                  : "bg-gray-800 text-white placeholder-gray-400 border-gray-600"
                }
              `}
             />

             {showCountryDropdown && (
               <div  className={`
                absolute z-10 w-full mt-1 border rounded-lg shadow-lg max-h-60 overflow-y-auto
                ${theme === "light" ? "bg-white border-gray-300" : "bg-gray-800 border-gray-600 text-white"}
              `}>
                 {(searchTerm ? filteredCountries : countries).length > 0 ? (
                   (searchTerm ? filteredCountries : countries).map((country: Country) => (
                     <div
                       key={country.code}
                       onClick={() =>
                        selectCountry(
                          country.code,
                          language === "TH" ? country.nameThai : country.name
                        )
                      }
                      className={`
                        px-4 py-2 cursor-pointer border-b last:border-b-0
                        ${theme === "light"
                          ? "hover:bg-gray-100 border-gray-200 text-gray-700"
                          : "hover:bg-gray-700 border-gray-600 text-gray-200"
                        }
                      `}
                     >
                       <div className="font-medium">{country.code}</div>
                       <div className="text-sm text-gray-600 dark:text-gray-400">
                         {language === "TH" ? country.nameThai : country.name}
                       </div>
                     </div>
                   ))
                 ) : (
                   <div className={`px-4 py-2 ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}>
                     {uiText(language).noCountry}
                   </div>
                 )}
               </div>
             )}
           </div>

           <div className="relative inline-block" ref={ref}>
            <button type="button" onClick={() => setOpen(!open)}
                className={`px-4 py-2 rounded-lg border font-medium inline-flex items-center justify-between w-32
                  ${theme === "light"
                    ? "bg-white text-black border-gray-300 hover:bg-gray-100"
                    : "bg-gray-800 text-white border-gray-600 hover:bg-gray-700"
                  }`}  >
                {language === "TH" ? year + 543 : year}
                <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor"  viewBox="0 0 24 24" >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {open && (
                <div className={`
                  absolute mt-1 rounded-lg shadow-sm w-32 overflow-hidden z-10
                  ${theme === "light" ? "bg-white text-black" : "bg-gray-700 text-white"}
                `}>
                  <ul className="py-1 text-sm">
                    {years.map((y) => (
                      <li key={y}>
                        <button
                        type="button"
                          className={`
                            w-full text-left px-4 py-2 cursor-pointer
                            ${theme === "light" ? "hover:bg-gray-100" : "hover:bg-gray-600"}
                          `}
                          onClick={() => { setYear(y); setOpen(false); }}
                        >
                          {y}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button  type="button" className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700" 
             onClick={() => {
               setSearchTerm("");
               setShowCountryDropdown(false);
               setHolidays([]);
               setLoading(false);
               setViewMode("calendar");
               setCurrentPage(1);
               setYear(new Date().getFullYear());
             }}
           >
            {uiText(language).clear}
           </button>  

           <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" >
            {uiText(language).search}
           </button>
        </form>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setViewMode("calendar")}
            className={`px-4 py-2 rounded-lg shadow ${
              viewMode === "calendar"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
           {uiText(language).calendar}
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-4 py-2 rounded-lg shadow ${
              viewMode === "list"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {uiText(language).list}
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">⏳{uiText(language).loading}</p>
        ) : (
          <>
            {viewMode === "calendar" ? (
              <FullCalendar
              key={`${year}-${language}`}
              plugins={[dayGridPlugin, interactionPlugin]}
              locales={[thLocale]}
              locale={language === "TH" ? "th" : "en"}
              headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth,dayGridWeek"
              }}
              buttonText={calendarButtonText(language)}
              initialView="dayGridMonth"
              events={holidays}
              height="auto"
              initialDate={new Date(`${year}-01-01`)}
              titleFormat={{
                year: language === "TH" ? "numeric" : "numeric",
                month: "long"
              }}
            />            
                ) : (
               <div className="mt-6">
                 {holidays.length > 0 ? (
                   <>
                     <div className="grid gap-4 mb-6">
                       {currentHolidays.map((h: HolidayItem, idx: number) => (
                         <div
                           key={idx}
                           className="p-4 border rounded-xl shadow-sm bg-white dark:bg-gray-800"
                         >
                           <h2 className="font-bold text-lg text-gray-800 dark:text-gray-200">{h.title}</h2>
                           <p className="text-sm text-gray-600 dark:text-gray-300">
                             {formatDisplayDate(h.date, language)}
                           </p>
                           <p className="text-gray-800 dark:text-gray-200">
                             {h.description}
                           </p>
                         </div>
                       ))}
                     </div>

                     {totalPages > 1 && (
                       <div className="flex justify-center items-center gap-2 mt-6">
                         <button
                           onClick={goToPrevPage}
                           disabled={currentPage === 1}
                           className={`px-3 py-2 rounded-lg ${
                             currentPage === 1
                               ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                               : "bg-blue-600 text-white hover:bg-blue-700"
                           }`}
                         >
                          {uiText(language).prev}
                         </button>

                         <div className="flex gap-1">
                           {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                             <button
                               key={page}
                               onClick={() => goToPage(page)}
                               className={`px-3 py-2 rounded-lg ${
                                 currentPage === page
                                   ? "bg-blue-600 text-white"
                                   : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                               }`}
                             >
                               {page}
                             </button>
                           ))}
                         </div>

                         <button
                           onClick={goToNextPage}
                           disabled={currentPage === totalPages}
                           className={`px-3 py-2 rounded-lg ${
                             currentPage === totalPages
                               ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                               : "bg-blue-600 text-white hover:bg-blue-700"
                           }`}
                         >
                          {uiText(language).next}
                         </button>
                       </div>
                     )}

                     <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
                      {uiText(language).showing(indexOfFirstItem + 1, Math.min(indexOfLastItem, holidays.length), holidays.length)}
                    </div>
                   </>
                 ) : (
                   <p className="text-xl text-center text-gray-500">{uiText(language).noData}</p>
                 )}
               </div>
             )}
          </>
        )}
      </div>
    </div>
  );
}
