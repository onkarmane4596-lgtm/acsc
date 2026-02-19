"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import PDFViewerModal from "@/components/PDFViewerModal";
import Topbar from "@/components/Topbar";
import { useState } from "react";
import {
  FileText,
  Download,
  Eye,
  Info,
  ShieldCheck,
  Calendar
} from "lucide-react";

/**
 * CollegeCommitteesPage.jsx
 * Simplified to show only the Committee PDF as requested.
 * Professional, clean layout focusing on the official document.
 */

export default function CollegeCommitteesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Official PDF path identified in research
  const pdfUrl = "/uploads/download/pdf/1771259528194_ACSCN-Committee-2024-25.pdf";

  const closeMemberModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Topbar />
      <Header />
      <Navbar />

      <main className="flex-grow pb-20 relative z-10">
        {/* HERO SECTION */}
        <div className="relative overflow-hidden bg-[#234E70] py-10 md:py-16">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
            <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black text-white uppercase tracking-tighter mb-6 drop-shadow-sm">
              Institutional Committees
            </h1>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
              <div className="h-2 w-32 bg-[#FFAE50] rounded-full shadow-[0_0_25px_rgba(255,174,80,0.6)]"></div>
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
            </div>
            {/* <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              Official list of academic, administrative, and statutory committees
              for the academic session 2024-2025.
            </p> */}
          </div>

          {/* Decorative shapes */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/30 blur-[120px] rounded-full"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/80 blur-[120px] rounded-full"></div>
        </div>

        {/* CONTENT CARD */}
        <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-20">
          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
            <div className="p-8 md:p-16">
              <div className="flex flex-col lg:flex-row items-center gap-12">

                {/* PDF PREVIEW BOX */}
                <div className="w-full lg:w-2/5 flex justify-center">
                  <div
                    className="relative group cursor-pointer perspective-1000"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <div className="absolute inset-0 bg-[#0097B2] blur-[40px] opacity-10 group-hover:opacity-25 transition-opacity duration-500"></div>
                    <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-12 lg:p-16 rounded-[2rem] border-2 border-dashed border-gray-200 group-hover:border-[#0097B2] transition-all duration-500 flex flex-col items-center justify-center transform group-hover:rotate-y-12">
                      <div className="relative">
                        <FileText className="w-32 h-32 text-[#234E70] group-hover:scale-110 transition-transform duration-500 ease-out" />
                        <div className="absolute top-0 right-0 -mr-2 -mt-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-sm">
                          PDF
                        </div>
                      </div>
                      <div className="mt-6 flex items-center gap-2 text-[#0097B2] font-bold group-hover:translate-y-1 transition-transform">
                        <Eye size={18} />
                        <span>PREVIEW</span>
                      </div>

                      {/* Interactive Badge */}
                      <div className="absolute -bottom-4 bg-white px-6 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2 group-hover:scale-105 transition-transform">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Document Active</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CONTENT AREA */}
                <div className="flex-1 text-center lg:text-left">
                  {/* <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                    <span className="flex items-center gap-1.5 px-4 py-1.5 bg-[#FDF4E3] text-[#B6862C] rounded-full text-[11px] font-black uppercase tracking-wider border border-[#B6862C]/20">
                      <Calendar size={12} />
                      Academic Year 2024-25
                    </span>
                    <span className="flex items-center gap-1.5 px-4 py-1.5 bg-[#E6F3FF] text-[#0097B2] rounded-full text-[11px] font-black uppercase tracking-wider border border-[#0097B2]/20">
                      <ShieldCheck size={12} />
                      Verified Official
                    </span>
                  </div> */}

                  <h2 className="text-4xl md:text-5xl font-black text-[#234E70] mb-6 leading-tight tracking-tighter">
                    Committee List
                  </h2>

                  <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                    Detailed list of all Internal Committees, Cell Members, and
                    Chairpersons for the Arts, Commerce and Science College, Nagthane.
                    This document serves as the official reference for institutional governance.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-[1.25rem] font-black text-lg shadow-xl shadow-cyan-900/30 hover:shadow-cyan-900/50 hover:-translate-y-1 active:scale-95 transition-all duration-300"
                    >
                      <Eye className="w-6 h-6" />
                      View Full Document
                    </button>
                    <a
                      href={pdfUrl}
                      download
                      className="flex items-center justify-center gap-3 px-10 py-5 bg-white text-[#234E70] border-2 border-slate-200 rounded-[1.25rem] font-extrabold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all duration-300"
                    >
                      <Download className="w-6 h-6" />
                      Download Link
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK INFO FOOTER */}
            {/* <div className="bg-slate-50/80 border-t border-slate-100 px-8 py-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-200">
                    <Info className="w-5 h-5 text-[#0097B2]" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold max-w-xs leading-relaxed">
                    If you are unable to view the PDF, please ensure you have a PDF
                    reader installed or click the download button for offline access.
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center md:text-right">
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">File Format</p>
                    <p className="text-xs font-black text-slate-700 uppercase">Adobe PDF</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200 hidden md:block"></div>
                  <div className="text-center md:text-right">
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Last Update</p>
                    <p className="text-xs font-black text-slate-700">February 2025</p>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {/* DECORATIVE BACKGROUND ELEMENTS */}
        <div className="absolute top-[40%] left-0 w-64 h-64 bg-[#0097B2]/5 blur-3xl rounded-full -ml-32 pointer-events-none"></div>
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#234E70]/5 blur-3xl rounded-full -mr-48 pointer-events-none"></div>
      </main>

      <Footer />

      {/* PDF Viewer */}
      <PDFViewerModal
        isOpen={isModalOpen}
        onClose={closeMemberModal}
        pdfUrl={pdfUrl}
        title="Institutional Committees"
      />
    </div>
  );
}
