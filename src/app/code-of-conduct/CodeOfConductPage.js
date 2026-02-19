"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  UserCheck,
  Users,
  Book,
  Gavel,
  ChevronRight,
  FileText,
  Download
} from "lucide-react";

/**
 * CodeOfConductPage.jsx
 * Redesigned to match Facilities / Courses / Activities / Students / RTI Page Structure
 * - Sticky Sidebar
 * - Corporate Hero
 * - Structured Code of Conduct Data
 */

const codeOfConductData = {
  students: {
    title: "Code of Conduct for Students",
    icon: Users,
    description: "Rules, regulations, and behavioral expectations for students.",
    content: "Access the comprehensive Code of Conduct for Students. This document outlines the rules, regulations, ethical standards, and behavioral expectations that all students must adhere to during their academic journey at the institution.",
    pdfUrl: "/pdf/Student-Code-of-Conduct.pdf", // Placeholder, adjust if specific file differs
    pdfLabel: "Download Student Code"
  },
  teachers: {
    title: "Code of Conduct for Teachers",
    icon: UserCheck,
    description: "Professional ethics and responsibilities for faculty members.",
    content: "Access the Code of Conduct for Teachers. This document defines the professional ethics, responsibilities, and behavioral standards that all faculty members are expected to maintain in their roles as educators and mentors.",
    pdfUrl: "/pdf/Teacher-Code-of-Conduct.pdf", // Placeholder
    pdfLabel: "Download Teacher Code"
  },
  "sanstha-constitution": {
    title: "Sanstha Constitution",
    icon: Book,
    description: "Governing principles and organizational structure of the Sanstha.",
    content: "Access the Sanstha Constitution document. This constitution outlines the governing principles, organizational structure, rules, and regulations that guide the functioning and management of the educational institution.",
    pdfUrl: "/pdf/Sanstha-Constitution.pdf",
    pdfLabel: "Download Constitution"
  },
  "university-act-2016": {
    title: "University Act 2016",
    icon: Gavel,
    description: "Legal framework under the Maharashtra Public Universities Act, 2016.",
    content: "Access the relevant sections of the University Act 2016. This document contains the legal framework, statutory provisions, and regulations that govern the functioning of universities and affiliated colleges under the Maharashtra Public Universities Act, 2016.",
    pdfUrl: "/pdf/University-Act.pdf",
    pdfLabel: "Download University Act"
  }
};

export default function CodeOfConductPage() {
  const [activeTab, setActiveTab] = useState("students");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = codeOfConductData[activeTab];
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
      <div className="relative overflow-hidden bg-[#234E70] py-12 md:py-16">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
          <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-sm">
            Code of Conduct
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Ensuring integrity, discipline, and professional ethics in our institution.
          </p>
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
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Policies & Rules</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(codeOfConductData).map((key) => {
                const item = codeOfConductData[key];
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
                  Guidelines
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8 space-y-8">

              <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-[#234E70] mb-4 flex items-center gap-2">
                      <FileText className="w-6 h-6 text-[#FFAE50]" />
                      Document Overview
                    </h3>
                    <p className="text-slate-700 leading-relaxed text-lg mb-6">
                      {CurrentData.content}
                    </p>

                    <div className="flex flex-wrap gap-4">
                      {CurrentData.pdfUrl ? (
                        <button
                          onClick={() => handleViewDocument(CurrentData.pdfUrl)}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0097B2] text-white font-bold rounded-lg shadow-md hover:bg-[#007A9B] hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                        >
                          <Download className="w-5 h-5" />
                          {CurrentData.pdfLabel || "Download Document"}
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-400 font-bold rounded-lg cursor-not-allowed">
                          Document Coming Soon
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="hidden md:block w-1/3">
                    <div className="bg-[#F0F9FF] p-6 rounded-xl border border-blue-100 text-center">
                      <Icon className="w-20 h-20 text-[#0097B2] mx-auto mb-4 opacity-80" />
                      <p className="text-sm text-[#234E70] font-semibold">
                        Official Document
                      </p>
                    </div>
                  </div>
                </div>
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
