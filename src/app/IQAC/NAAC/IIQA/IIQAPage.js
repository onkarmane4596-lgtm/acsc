"use client";

import { useState } from "react";
import {
  FileText,
  ExternalLink
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function IIQAPage() {
  const [activeTab, setActiveTab] = useState("iiqa");

  const TABS = [
    { id: "iiqa", label: "IIQA Documents", icon: <FileText size={18} /> },
  ];

  const iiqaData = [
    {
      title: "Institutional Information for Quality Assessment (IIQA)",
      link: "/pdf/naac/IIQA-F.pdf",
      date: "2023-24"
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
              IIQA
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Institutional Information for Quality Assessment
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

              <div className="animate-fade-in-up relative z-10">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-[#234E70] mb-2">
                      IIQA Documents
                    </h2>
                    <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">
                      Official Documents & Reports
                    </p>
                  </div>

                  {/* Documents List */}
                  <div className="grid grid-cols-1 gap-4">
                    {iiqaData.map((doc, idx) => (
                      <div key={idx} className="bg-white border border-slate-100 p-6 shadow-sm rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-6 group/item hover:shadow-xl hover:border-[#0097B2]/30 transition-all duration-500 relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0097B2] opacity-0 group-hover/item:opacity-100 transition-opacity"></div>

                        <div className="flex items-center gap-4 w-full">
                          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-[#0097B2] group-hover/item:scale-110 transition-transform duration-500 border border-slate-100 shadow-sm">
                            <FileText size={24} />
                          </div>
                          <div>
                            <h3 className="text-slate-700 font-bold text-lg leading-snug group-hover/item:text-[#234E70] transition-colors">
                              {doc.title}
                            </h3>
                            {doc.date && (
                              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1">
                                Academic Year: {doc.date}
                              </p>
                            )}
                          </div>
                        </div>

                        <a
                          href={doc.link}
                          target="_blank"
                          className="flex items-center gap-2 text-white bg-[#234E70] hover:bg-[#0097B2] whitespace-nowrap px-6 py-3 rounded-xl shadow-lg hover:shadow-cyan-900/20 font-black text-xs uppercase tracking-widest transition-all hover:-translate-y-0.5"
                        >
                          <span>View PDF</span>
                          <ExternalLink size={14} className="text-[#FFAE50]" />
                        </a>
                      </div>
                    ))}
                  </div>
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
