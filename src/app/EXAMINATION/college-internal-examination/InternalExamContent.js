"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
  FileText,
  CheckCircle,
  Award,
  Download,
  AlertCircle,
  BookOpen
} from "lucide-react";

export default function CollegeInternalExaminationPage() {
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
              Internal Examination
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Assessment Guidelines & Evaluation Process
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
                <CheckCircle size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Assessment</p>
                <h3 className="text-xl font-bold text-[#234E70]">Continuous</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Award size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Process</p>
                <h3 className="text-xl font-bold text-[#234E70]">Transparent</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <BookOpen size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Guidelines</p>
                <h3 className="text-xl font-bold text-[#234E70]">Strictly Followed</h3>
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
                <FileText className="text-[#0097B2]" />
                Evaluation System
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                The college follows a robust system of internal evaluation to ensure continuous monitoring
                of students' academic progress. The internal examination committee oversees the scheduling
                and conduct of tests, ensuring fairness and transparency.
              </p>

              <iframe
                src="/pdf/Internal-Examination-Evaluation.pdf"
                className="w-full h-[600px] rounded-xl border border-slate-200 shadow-inner bg-slate-50"
                title="Internal Examination Evaluation PDF"
              />

              <div className="mt-4 flex justify-center">
                <a
                  href="/pdf/Internal-Examination-Evaluation.pdf"
                  target="_blank"
                  className="flex items-center gap-2 text-[#0097B2] font-semibold hover:underline"
                >
                  <Download size={18} />
                  Download Evaluation Guidelines PDF
                </a>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex gap-4">
              <AlertCircle className="text-blue-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-blue-800 mb-1">Student Instructions</h4>
                <ul className="list-disc list-inside text-sm text-blue-700/80 space-y-1">
                  <li>Attendance is mandatory for all internal examinations.</li>
                  <li>Students must carry their identity cards during exams.</li>
                  <li>Malpractice of any kind will attract strict disciplinary action.</li>
                </ul>
              </div>
            </div>

          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <CheckCircle size={20} className="text-[#FFAE50]" />
                Key Objectives
              </h3>
              <ul className="space-y-4 relative z-10 text-sm text-cyan-50">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>To assess understanding of subject matter.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>To improve writing and analytical skills.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>To prepare students for university examinations.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>To provide feedback for improvement.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
              <h3 className="font-bold text-[#234E70] mb-4">Related Links</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/EXAMINATION/cie-calendar" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    CIE Calendar
                  </Link>
                </li>
                <li>
                  <Link href="/EXAMINATION/exam-timetable" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    Exam Timetable
                  </Link>
                </li>
                <li>
                  <Link href="/EXAMINATION/results" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    Results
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
