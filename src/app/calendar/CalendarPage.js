"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Download,
  ChevronRight,
  FileText
} from "lucide-react";

/**
 * CalendarPage.jsx
 * Redesigned to match Facilities / Courses / Activities / Students / RTI / Code of Conduct Page Structure
 * - Sticky Sidebar
 * - Corporate Hero
 * - Structured Calendar Data
 */

const calendarData = {
  "academic-calendars": {
    title: "Academic Calendars",
    icon: CalendarIcon,
    description: "Yearly academic schedules and event timelines.",
    items: [
      { id: "cal-24-25", label: "Academic Calendar 2024-25", href: "/pdf/calender/Academic-Calendar-2024-2025-F.pdf", year: "2024-25" },
      { id: "cal-23-24", label: "Academic Calendar 2023-24", href: "/pdf/calender/Academic-Calendar-2023-2024.pdf", year: "2023-24" },
      { id: "cal-22-23", label: "Academic Calendar 2022-23", href: "/pdf/calender/Academic-Calendar-2022-2023.pdf", year: "2022-23" },
      { id: "cal-21-22", label: "Academic Calendar 2021-22", href: "/pdf/calender/Academic_Calendar-2021-22-F.pdf", year: "2021-22" },
    ]
  },
  "administrative-calendar": {
    title: "Administrative Calendar",
    icon: Clock,
    description: "Schedule for administrative activities and holidays.",
    items: [
      { id: "admin-2024", label: "Administrative Calendar", href: "/pdf/calender/Administrative-Calender.pdf" },
    ]
  }
};

export default function CalendarPage() {
  const [activeTab, setActiveTab] = useState("academic-calendars");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = calendarData[activeTab];
  const Icon = CurrentData.icon;

  const handleViewDocument = (url) => {
    if (url) window.open(url, "_blank");
    else alert("Document is not available yet.");
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Topbar />
      <Header />
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-[#234E70] py-12 md:py-10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
          <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-sm">
            Academic & Administrative Calendar
          </h1>
          {/* <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Stay updated with our yearly schedules, events, and important dates.
          </p> */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
            <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.6)]"></div>
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
          </div>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* SIDEBAR */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-2 sticky top-24 overflow-hidden">
            <div className="p-4 bg-[#F1F5F9] rounded-xl mb-2">
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Calendars</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(calendarData).map((key) => {
                const item = calendarData[key];
                const isActive = activeTab === key;
                const ItemIcon = item.icon;

                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold text-left
                          ${isActive
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-md relative overflow-hidden"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                        `}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    )}
                    <ItemIcon className={`w-5 h-5 ${isActive ? "text-[#FFAE50]" : "text-slate-400 group-hover:text-[#0097B2]"}`} />
                    <span className="flex-grow">{item.title}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-white/70" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl shadow-xl min-h-[500px] border border-slate-100 overflow-hidden relative">

            {/* Header Banner */}
            <div className="bg-[#F8FAFC] border-b border-slate-100 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Icon className="w-64 h-64 text-[#234E70]" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3FF] text-[#0097B2] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0097B2]/20">
                  <Icon className="w-3 h-3" />
                  Schedules
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8 space-y-8">

              <div className="grid gap-4">
                {CurrentData.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#E6F3FF] rounded-lg text-[#0097B2]">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#234E70]">{item.label}</h3>
                        {item.year && <span className="text-sm text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded text-xs mt-1 inline-block">{item.year}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => handleViewDocument(item.href)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0097B2] text-white font-bold rounded-lg shadow hover:bg-[#007A9B] hover:shadow-lg transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Download PDF</span>
                      <span className="sm:hidden">View</span>
                    </button>
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom Decorative Bar */}
            <div className="h-2 bg-gradient-to-r from-[#234E70] to-[#0097B2]"></div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
