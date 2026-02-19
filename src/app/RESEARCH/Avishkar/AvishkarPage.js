"use client";

import {
  Lightbulb,
  Target,
  Award,
  Download,
  FileText,
  Microscope
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

// 👉 CHANGE THIS TO YOUR AVISHKAR PDF LINK
const pdfUrl = "/pdf/6.-AVISHKAR-RESEARCH-COMPETITION-1.pdf";

export default function AvishkarPage() {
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
              Avishkar
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Student Research Participation & Innovation Initiative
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

        {/* STATS OVERVIEW */}
        <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Lightbulb size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Focus</p>
                <h3 className="text-xl font-bold text-[#234E70]">Innovation</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Target size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Level</p>
                <h3 className="text-xl font-bold text-[#234E70]">State / University</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Award size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Participants</p>
                <h3 className="text-xl font-bold text-[#234E70]">UG / PG / PhD</h3>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-12 space-y-12">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* About Section */}
              <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0097B2]/10 to-transparent rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>

                <h2 className="text-2xl font-bold text-[#234E70] mb-4 flex items-center gap-2">
                  <Microscope className="text-[#0097B2]" />
                  About Avishkar
                </h2>
                <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                  <p className="mb-4">
                    <strong>Avishkar</strong> is a State Level Inter-University Research Competition
                    initiated by the Governor of Maharashtra. It aims to inculcate a research culture
                    and promote innovative thinking among students from undergraduate to doctoral levels.
                  </p>
                  <p>
                    The competition provides a platform for students to present their research findings,
                    exchange ideas, and interact with experts. It encourages original thinking and
                    problem-solving skills, fostering the next generation of researchers and innovators.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <h4 className="font-bold text-[#234E70] mb-2 text-sm">Objectives</h4>
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                      <li>Identify hidden talent</li>
                      <li>Provide research opportunities</li>
                      <li>Develop scientific temper</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <h4 className="font-bold text-[#234E70] mb-2 text-sm">Categories</h4>
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                      <li>Humanities & Languages</li>
                      <li>Commerce & Management</li>
                      <li>Pure Sciences</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* SIDEBAR / PDF SECTION */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-white/20 transition-all"></div>

                <h3 className="text-xl font-bold mb-2 relative z-10 flex items-center gap-2">
                  <FileText size={20} className="text-[#FFAE50]" />
                  Activity Report
                </h3>
                <p className="text-cyan-100 text-sm mb-6 relative z-10">
                  Download the detailed report on Avishkar participation and student achievements.
                </p>

                <a
                  href={pdfUrl}
                  target="_blank"
                  className="w-full flex items-center justify-center gap-2 bg-[#FFAE50] text-[#234E70] hover:bg-white transition-all font-bold py-3.5 rounded-xl shadow-lg relative z-10"
                >
                  <Download size={18} />
                  Download PDF
                </a>
              </div>

              {/* PDF PREVIEW FRAME */}
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-2 h-[400px] hidden md:block">
                <iframe
                  src={pdfUrl}
                  className="w-full h-full rounded-xl"
                  title="Avishkar PDF Preview"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
