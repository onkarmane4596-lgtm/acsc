"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Book,
  Globe,
  Award,
  FileText,
  ChevronRight,
  Download,
  ExternalLink,
  Library,
  Languages,
  Mic2
} from "lucide-react";

/**
 * CollegePublicationPage.jsx
 * Redesigned to match Corporate/Modern Theme
 * - Sticky Sidebar
 * - Corporate Hero
 * - Clean Card Design for all publications and proceedings
 */

const publicationData = {
  "college-magazines": {
    title: "College Magazines",
    icon: BookOpen,
    description: "Annual college magazines featuring student contributions, articles, and reviews of academic year activities.",
    items: [
      { id: 3, year: "2023-24", title: "College Magazine 2023-24", subtitle: "Annual Publication", pdfUrl: null },
      { id: 2, year: "2022-23", title: "College Magazine 2022-23", subtitle: "Annual Publication", pdfUrl: null },
      { id: 1, year: "2021-22", title: "College Magazine 2021-22", subtitle: "Annual Publication", pdfUrl: null },
    ]
  },
  "books-and-proceedings": {
    title: "Books & Proceedings",
    icon: Library,
    description: "Specialized books and conference proceedings published by the institution's academic community.",
    items: [
      { id: 1, year: "2022-23", title: "Books and Proceedings 2022-23", subtitle: "Academic Publications", pdfUrl: null },
      { id: 2, year: "2023-24", title: "Books and Proceedings 2023-24", subtitle: "Academic Publications", pdfUrl: null },
      { id: 3, year: "2024-25", title: "Books and Proceedings 2024-25", subtitle: "Academic Publications", pdfUrl: null },
    ]
  },
  "national-webinar": {
    title: "National Webinar (AI Era)",
    icon: Mic2,
    description: "One Day National Webinar on Study of Literature and Language: Opportunities and Challenges in the AI Era.",
    items: [
      {
        id: "webinar-1",
        title: "Webinar Proceedings",
        subtitle: "Opportunities and Challenges in the AI Era",
        pdfUrl: null
      }
    ]
  },
  "international-conference": {
    title: "International Conference",
    icon: Globe,
    description: "One Day Multidisciplinary International Conference on Viksit Bharat: Sustainable Development through World Peace.",
    items: [
      {
        id: "conf-1",
        title: "Conference Proceedings",
        subtitle: "Viksit Bharat: Sustainable Development through World Peace",
        pdfUrl: null
      }
    ]
  },
  "special-issue-vol-6a": {
    title: "Special Issue Vol. VI (A)",
    icon: Award,
    description: "Research and scholarly contributions published in Special Issue 16 Volume VI (A).",
    items: [
      { id: "v6a", title: "Special Issue 16 Volume VI (A)", subtitle: "Research Publication", pdfUrl: null }
    ]
  },
  "special-issue-vol-6b": {
    title: "Special Issue Vol. VI (B)",
    icon: Award,
    description: "Research and scholarly contributions published in Special Issue 16 Volume VI (B).",
    items: [
      { id: "v6b", title: "Special Issue 16 Volume VI (B)", subtitle: "Research Publication", pdfUrl: null }
    ]
  },
  "special-issue-vol-6c": {
    title: "Special Issue Vol. VI (C)",
    icon: Award,
    description: "Research and scholarly contributions published in Special Issue 16 Volume VI (C).",
    items: [
      { id: "v6c", title: "Special Issue 16 Volume VI (C)", subtitle: "Research Publication", pdfUrl: null }
    ]
  },
  "alumni-booklet": {
    title: "Alumni Booklet",
    icon: Book,
    description: "Comprehensive directory and overview of the Alumni Association and its distinguished members.",
    items: [
      { id: "alumni", title: "Alumni Booklet", subtitle: "Alumni Association Publication", pdfUrl: null }
    ]
  }
};

export default function CollegePublicationPage() {
  const [activeTab, setActiveTab] = useState("college-magazines");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: "smooth" });
  }, [activeTab]);

  const currentData = publicationData[activeTab];
  const Icon = currentData.icon;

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
            College Publications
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
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">
                Categories
              </h3>
            </div>
            <div className="flex flex-col gap-1 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {Object.keys(publicationData).map((key) => {
                const item = publicationData[key];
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
                    <ItemIcon
                      className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-[#FFAE50]" : "text-slate-400 group-hover:text-[#0097B2]"
                        }`}
                    />
                    <span className="flex-grow leading-tight">{item.title}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-white/70 flex-shrink-0" />}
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
                  Publications
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">
                  {currentData.title}
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {currentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8">
              <div className="grid gap-4">
                {currentData.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-50 rounded-lg text-[#234E70]">
                        <FileText className="w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-[#234E70] mb-1">
                          {item.title} {item.year ? `(${item.year})` : ""}
                        </h4>
                        <div className="text-slate-500 text-sm font-medium">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {item.pdfUrl ? (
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
                        <div className="px-4 py-2 bg-slate-50 text-slate-400 font-bold rounded-lg text-xs border border-slate-200 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-300 rounded-full animate-pulse"></div>
                          Coming Soon
                        </div>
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

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
