"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  Globe,
  FileCheck,
  Info,
  Download,
  ExternalLink,
  ChevronRight,
  BookOpen
} from "lucide-react";

/**
 * DistanceLearningPage.jsx
 * Redesigned to match Corporate/Modern Theme (Admission, Alumni, etc.)
 * - Sticky Sidebar
 * - Corporate Hero
 * - Clean Card Design for Documents & Links
 */

const distanceLearningData = {
  "suk-distance-admission": {
    title: "Distance Admission Portal",
    icon: Globe,
    description: "Official distance learning admission portal of Shivaji University, Kolhapur.",
    items: [
      {
        id: "suk-portal",
        title: "Shivaji University, Kolhapur Distance Admission",
        subtitle: "Visit the official portal for admission details and application.",
        href: "https://www.unishivaji.ac.in/mdistedu/distance-home",
        type: "external"
      },
    ]
  },
  "ma-approval-letter": {
    title: "M.A. Approval Letter",
    icon: FileCheck,
    description: "Official approval documentation for the M.A. Distance Learning Program.",
    items: [
      {
        id: "ma-approval",
        title: "M. A. on Distance Mode Approval Letter",
        subtitle: "Shivaji University Kolhapur - Official Approval",
        pdfUrl: "/pdf/M.-A.-on-Distance-Mode-Approval-Letter-Shivaji-University-Kolhapur.pdf",
        type: "document"
      },
    ]
  },
  "mcom-approval-letter": {
    title: "M.Com. Approval Letter",
    icon: FileCheck,
    description: "Official approval documentation for the M.Com. Distance Learning Program.",
    items: [
      {
        id: "mcom-approval",
        title: "M. Com. on Distance Mode Approval Letter",
        subtitle: "Shivaji University Kolhapur - Official Approval",
        pdfUrl: "/pdf/M.-Com.-on-Distance-Mode-Approval-Letter-Shivaji-University-Kolhapur_0001.pdf",
        type: "document"
      },
    ]
  },
  "admission-details": {
    title: "Admission Details",
    icon: Info,
    description: "Comprehensive details regarding M.A. / M.Com. distance education admission process, eligibility, and fees.",
    items: [
      {
        id: "adm-details",
        title: "M. A. / M. Com. Admission Details",
        subtitle: "Distance Education - Shivaji University Kolhapur",
        pdfUrl: "/pdf/Dist.-ad.pdf",
        type: "document"
      },
    ]
  }
};

export default function DistanceLearningPage() {
  const [activeTab, setActiveTab] = useState("suk-distance-admission");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = distanceLearningData[activeTab];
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
            Distance Learning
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
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Resources</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(distanceLearningData).map((key) => {
                const item = distanceLearningData[key];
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
                  Distance Education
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
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-50 rounded-lg text-[#234E70]">
                        {item.type === 'external' ? <Globe className="w-8 h-8" /> : <FileCheck className="w-8 h-8" />}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-[#234E70] mb-1">{item.title}</h4>
                        <div className="text-slate-500 text-sm font-medium">{item.subtitle}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {item.type === 'external' ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#0097B2] text-white font-bold rounded-lg hover:bg-[#007A9B] transition-colors w-full sm:w-auto text-sm shadow-sm"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Visit Portal
                        </a>
                      ) : (
                        item.pdfUrl ? (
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
                        )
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
