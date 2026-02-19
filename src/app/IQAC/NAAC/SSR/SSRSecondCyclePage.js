"use client";

import { useState } from "react";
import {
  FileText,
  Download,
  ExternalLink,
  ChevronRight,
  Award
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function SSRSecondCyclePage() {
  const [activeTab, setActiveTab] = useState("ssr2");

  const TABS = [
    { id: "ssr2", label: "SSR – Cycle 2", icon: <Award size={18} /> },
  ];

  const documents = [
    {
      title: "Self Study Report (SSR) – NAAC Cycle 2",
      link: "/pdf/naac/SSR-F.pdf",
      type: "pdf"
    },
    {
      title: "Extended Profile – Cycle 2",
      link: "",
      type: "link"
    },
    {
      title: "Peer Team Report – Cycle 2",
      link: "#",
      type: "link"
    },
    {
      title: "NAAC Grade Certificate – Cycle 2",
      link: "/pdf/naac/2nd-Cycle-NAAC-Certificate.pdf",
      type: "pdf"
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
              SSR – NAAC Cycle 2
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Self Study Report for NAAC Accreditation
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
                    <h2 className="text-3xl font-bold text-[#234E70] mb-2 flex items-center gap-3">
                      SSR Documents
                      <span className="text-sm font-medium text-[#0097B2] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100 uppercase tracking-widest">
                        Cycle 2
                      </span>
                    </h2>
                  </div>

                  <div className="grid gap-4">
                    {documents.map((doc, idx) => (
                      <a
                        key={idx}
                        href={doc.link || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className={`group relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-xl hover:border-[#0097B2]/30 transition-all duration-300 flex items-center gap-5 ${!doc.link && "opacity-60 cursor-not-allowed"}`}
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#234E70] to-[#0097B2] opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-[#234E70] group-hover:bg-[#E6F3FF] group-hover:text-[#0097B2] transition-colors flex-shrink-0">
                          <FileText size={24} />
                        </div>

                        <div className="flex-grow">
                          <h3 className="font-bold text-slate-700 text-lg group-hover:text-[#234E70] transition-colors">
                            {doc.title}
                          </h3>
                          {doc.link ? (
                            <span className="text-xs font-semibold text-slate-400 mt-1 flex items-center gap-1 group-hover:text-[#0097B2]">
                              View Document <ExternalLink size={10} />
                            </span>
                          ) : (
                            <span className="text-xs font-semibold text-slate-400 mt-1">
                              Coming Soon
                            </span>
                          )}
                        </div>

                        <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 group-hover:text-[#0097B2] group-hover:border-[#0097B2] transition-all duration-300 group-hover:rotate-45">
                          {doc.link ? <ExternalLink size={18} /> : <div className="w-2 h-2 bg-slate-300 rounded-full"></div>}
                        </div>
                      </a>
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
