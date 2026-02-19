"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  FileText,
  Users,
  Download,
  ExternalLink,
  ChevronRight,
  GraduationCap
} from "lucide-react";

/**
 * AdmissionPage.jsx
 * Redesigned to match Corporate/Modern Theme (Alumni, Facilities, etc.)
 * - Sticky Sidebar
 * - Corporate Hero
 * - Clean Card Design for PDFs
 */

const admissionData = {
  prospectus: {
    title: "Prospectus",
    icon: FileText,
    description: "Download the official admission prospectus. Contains detailed information about courses, eligibility, fees, and important dates.",
    items: [
      { id: 1, year: "2025-26", pdfUrl: "/pdf/Prosprctus/Propectus-2025-26_compressed.pdf", highlight: true },
      { id: 2, year: "2024-25", pdfUrl: "/pdf/Prosprctus/Propectus-2024-25_compressed.pdf", highlight: false },
    ]
  },
  "students-profile": {
    title: "Students Profile",
    icon: Users,
    description: "View and download student profile reports, including enrollment statistics, demographics, and performance metrics.",
    items: [
      { id: 1, year: "2025-26", pdfUrl: "#", highlight: true, note: "Coming Soon" },
      { id: 2, year: "2024-25", pdfUrl: "/pdf/Prosprctus/Admi.-Register-2024-25.pdf", highlight: false },
    ]
  }
};

export default function AdmissionPage() {
  const [activeTab, setActiveTab] = useState("prospectus");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = admissionData[activeTab];
  const Icon = CurrentData.icon;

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
            Admission
          </h1>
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
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Information</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(admissionData).map((key) => {
                const item = admissionData[key];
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
                  Documentation
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8">
              <div className="grid gap-4">
                {CurrentData.items.map((item, index) => (
                  <div key={index} className={`flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white border rounded-xl hover:shadow-md transition-shadow gap-4 ${item.highlight ? 'border-[#FFAE50]/50 shadow-sm ring-1 ring-[#FFAE50]/20' : 'border-slate-200'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg ${item.highlight ? 'bg-[#FFF8F1] text-[#FFAE50]' : 'bg-slate-50 text-[#234E70]'}`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-lg font-bold text-[#234E70]">{item.title || `${CurrentData.title} ${item.year}`}</h4>
                          {item.highlight && (
                            <span className="bg-[#FFAE50] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider">
                              Running
                            </span>
                          )}
                        </div>
                        <div className="text-slate-500 text-sm font-medium">Academic Year: {item.year}</div>
                        {item.note && <div className="text-amber-600 text-xs font-bold mt-1 uppercase tracking-wide">{item.note}</div>}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {item.pdfUrl && item.pdfUrl !== "#" ? (
                        <>
                          <a
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#0097B2] text-[#0097B2] font-bold rounded-lg hover:bg-blue-50 transition-colors w-full sm:w-auto text-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                            View
                          </a>
                          <a
                            href={item.pdfUrl}
                            download
                            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#0097B2] text-white font-bold rounded-lg hover:bg-[#007A9B] transition-colors w-full sm:w-auto text-sm shadow-sm"
                          >
                            <Download className="w-4 h-4" />
                            Download
                          </a>
                        </>
                      ) : (
                        <button disabled className="px-4 py-2 bg-slate-100 text-slate-400 font-bold rounded-lg text-sm cursor-not-allowed">
                          Unavailable
                        </button>
                      )}
                    </div>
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
