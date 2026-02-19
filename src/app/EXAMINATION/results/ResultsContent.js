"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
  FileText,
  ExternalLink,
  BarChart,
  PieChart,
  Award
} from "lucide-react";

export default function ResultsPage() {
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
              Examination Results
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Semester-wise Academic Performance & Result Analysis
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
                <FileText size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">University</p>
                <h3 className="text-xl font-bold text-[#234E70]">External Results</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <PieChart size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">College</p>
                <h3 className="text-xl font-bold text-[#234E70]">Internal Marks</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Award size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Performance</p>
                <h3 className="text-xl font-bold text-[#234E70]">Merit List</h3>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CONTENT AREA */}
          <div className="lg:col-span-2 space-y-8">

            {/* Introduction */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-[#234E70] mb-4 flex items-center gap-2">
                <BarChart className="text-[#0097B2]" />
                Academic Results
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Students can check their semester-wise examination results through the official university portal
                or access internal assessment marks from the college records. Select the appropriate link below.
              </p>
            </div>

            {/* Results Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* University Results Card */}
              <a
                href="https://www.unishivaji.ac.in/exam/Results"
                target="_blank"
                className="group bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-sm hover:shadow-xl border border-blue-100 p-6 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100/50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>

                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ExternalLink size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#234E70]">University Results</h3>
                </div>

                <p className="text-sm text-slate-500 mb-6 relative z-10">
                  Check Shivaji University external examination results.
                </p>

                <span className="relative z-10 flex items-center gap-2 text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  View Online &rarr;
                </span>
              </a>

              {/* Internal Results Card */}
              <a
                href="#"
                className="group bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-sm hover:shadow-xl border border-emerald-100 p-6 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-100/50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>

                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <FileText size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#234E70]">Internal Results</h3>
                </div>

                <p className="text-sm text-slate-500 mb-6 relative z-10">
                  View college-level continuous assessment (CIE) marks.
                </p>

                <span className="relative z-10 flex items-center gap-2 text-emerald-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  View Marks &rarr;
                </span>
              </a>

            </div>

          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <Award size={20} className="text-[#FFAE50]" />
                Result Analysis
              </h3>
              <p className="text-cyan-50 text-sm mb-4 relative z-10 leading-relaxed">
                The college consistently achieves excellent results in university examinations, with many students securing top ranks in merit lists.
              </p>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm relative z-10 border border-white/10">
                <Link href="/EXAMINATION/meritorious-students" className="flex items-center justify-between text-white hover:text-[#FFAE50] transition-colors">
                  <span className="font-bold text-sm">View Toppers List</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
              <h3 className="font-bold text-[#234E70] mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/EXAMINATION/university-examination" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    Exam Portal
                  </Link>
                </li>
                <li>
                  <Link href="/EXAMINATION/cie-calendar" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    CIE Calendar
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
