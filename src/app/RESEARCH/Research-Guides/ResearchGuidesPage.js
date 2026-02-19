"use client";

import { useState } from "react";
import {
  Users,
  BookOpen,
  School,
  Award,
  LayoutGrid,
  Search
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function ResearchGuidesPage() {
  const [activeTab, setActiveTab] = useState("guides");

  const TABS = [
    { id: "guides", label: "Research Guides", icon: <Users size={18} /> },
  ];

  const guides = [
    {
      id: 1,
      name: "Prin. Dr. J. S. Patil",
      subject: "Economics",
      university: "Shivaji University, Kolhapur",
      initials: "JP",
      color: "bg-blue-100 text-blue-700"
    },
    {
      id: 2,
      name: "Dr. A. A. Karande",
      note: "Former Principal",
      subject: "English",
      university: "Shivaji University, Kolhapur",
      initials: "AK",
      color: "bg-emerald-100 text-emerald-700"
    },
    {
      id: 3,
      name: "Dr. S. K. Mane",
      note: "I/C Principal",
      subject: "Sociology",
      university: "Shivaji University, Kolhapur",
      initials: "SM",
      color: "bg-purple-100 text-purple-700"
    },
    {
      id: 4,
      name: "Dr. R. J. Sable",
      subject: "Commerce",
      university: "SPP University, Pune",
      initials: "RS",
      color: "bg-orange-100 text-orange-700"
    },
    {
      id: 5,
      name: "Dr. S. V. Shelake",
      note: "I/C Principal",
      subject: "English",
      university: "Shivaji University, Kolhapur",
      initials: "SS",
      color: "bg-cyan-100 text-cyan-700"
    },
    {
      id: 6,
      name: "Dr. A. D. Jadhav",
      subject: "History",
      university: "Shivaji University, Kolhapur",
      initials: "AJ",
      color: "bg-rose-100 text-rose-700"
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Topbar />
      <Header />
      <Navbar />

      <main className="flex-grow pb-12 relative z-10">
        {/* HEADER */}
        <div className="relative overflow-hidden bg-[#234E70] py-10">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
            <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
              Research Guides
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Recognised Research Guides & Mentors
            </p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
              <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
            </div>
          </div>

          {/* Decorative abstract shape */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/20 blur-[100px] rounded-full"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/50 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
              <div className="flex flex-col gap-1.5">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                                            w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                            ${activeTab === tab.id
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                                        `}
                  >
                    <span className={`transition-all duration-300 ${activeTab === tab.id ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                      {tab.icon}
                    </span>
                    <span className="flex-grow">{tab.label}</span>
                    {activeTab === tab.id && (
                      <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full animate-pulse shadow-[0_0_8px_#FFAE50]"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CONTENT AREA */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 min-h-[600px] border border-gray-100 relative overflow-hidden">

              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0097B2]/5 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

              <div className="relative z-10 animate-fade-in-up">
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-[#234E70] mb-2 flex items-center gap-2">
                      <Award className="text-[#0097B2]" />
                      Faculty Members
                    </h2>
                    <p className="text-slate-600">
                      List of recognized research guides under various universities.
                    </p>
                  </div>
                  <div className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 border border-slate-200">
                    Total Guides: {guides.length}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {guides.map((guide) => (
                    <div
                      key={guide.id}
                      className="group relative bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-[#0097B2]/30 transition-all duration-300 flex flex-col"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-14 h-14 ${guide.color} rounded-2xl flex items-center justify-center text-xl font-bold shadow-inner`}>
                          {guide.initials}
                        </div>
                        {guide.note && (
                          <span className="px-3 py-1 bg-[#FFAE50]/10 text-[#d97706] text-xs font-bold rounded-full uppercase tracking-wider border border-[#FFAE50]/20">
                            {guide.note}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-[#234E70] group-hover:text-[#0097B2] transition-colors mb-4">
                        {guide.name}
                      </h3>

                      <div className="space-y-3 mt-auto">
                        <div className="flex items-center gap-3 text-slate-600 text-sm">
                          <BookOpen size={16} className="text-[#0097B2] flex-shrink-0" />
                          <span className="font-medium bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                            {guide.subject}
                          </span>
                        </div>
                        <div className="flex items-start gap-3 text-slate-600 text-sm">
                          <School size={16} className="text-[#0097B2] flex-shrink-0 mt-0.5" />
                          <span>{guide.university}</span>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
