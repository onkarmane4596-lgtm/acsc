"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import {
  CalendarDays,
  FileText,
  Clock,
  CheckCircle,
  Download,
  AlertCircle
} from "lucide-react";

export default function CIECalendarContent() {
  // Logic to determine Academic Year
  // Rule: Current Year is X. If Month > March (April onwards), Year = X-(X+1). Else (Jan-Mar), Year = (X-1)-X.
  const date = new Date();
  const month = date.getMonth(); // 0-11
  const year = date.getFullYear();

  // If April (3) or later, it's the start of new academic year
  // e.g., April 2026 -> 2026-27
  // e.g., Feb 2026 -> 2025-26
  const startYear = month > 2 ? year : year - 1;
  const endYear = (startYear + 1).toString().slice(-2);
  const currentAcademicYear = `${startYear}-${endYear}`;

  // CIE Calendar data by academic year
  const cieCalendars = [
    {
      year: currentAcademicYear,
      semester: "Odd Semester",
      file: "#",
      status: "Active",
    },
    {
      year: currentAcademicYear,
      semester: "Even Semester",
      file: "#",
      status: "Upcoming",
    },
    {
      year: `${startYear - 1}-${startYear.toString().slice(-2)}`,
      semester: "Odd Semester",
      file: "#",
      status: "Archived",
    },
    {
      year: `${startYear - 1}-${startYear.toString().slice(-2)}`,
      semester: "Even Semester",
      file: "#",
      status: "Archived",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Upcoming":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Archived":
        return "bg-slate-100 text-slate-500 border-slate-200";
      default:
        return "bg-slate-100 text-slate-500 border-slate-200";
    }
  };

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
              CIE Calendar
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Continuous Internal Evaluation Schedule ({currentAcademicYear})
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
                <CalendarDays size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Current Academic Year</p>
                <h3 className="text-xl font-bold text-[#234E70]">{currentAcademicYear}</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Clock size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Frequency</p>
                <h3 className="text-xl font-bold text-[#234E70]">Semester-wise</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <CheckCircle size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Evaluation</p>
                <h3 className="text-xl font-bold text-[#234E70]">Continuous</h3>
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
                About CIE
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Continuous Internal Evaluation (CIE) is an integral part of the academic curriculum.
                It ensures that students are assessed consistently throughout the semester via assignments,
                unit tests, presentations, and practical examinations, rather than just a final end-semester exam.
              </p>
            </div>

            {/* Calendar Grid */}
            <div>
              <h3 className="text-xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                <CalendarDays className="text-[#FFAE50]" />
                Academic Calendars
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cieCalendars.map((cal, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#0097B2]/30 transition-all duration-300 p-6 group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-[#234E70]/5 p-3 rounded-xl text-[#234E70]">
                        <CalendarDays size={24} />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(cal.status)}`}>
                        {cal.status}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-[#234E70] mb-1">Academic Year {cal.year}</h4>
                    <p className="text-sm font-medium text-slate-500 mb-6">{cal.semester}</p>

                    <a
                      href={cal.file}
                      className="w-full flex items-center justify-center gap-2 bg-slate-50 text-slate-700 hover:bg-[#0097B2] hover:text-white font-semibold py-3 rounded-xl transition-colors"
                    >
                      <Download size={18} />
                      Download PDF
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Notice Box */}
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex gap-4">
              <AlertCircle className="text-amber-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-amber-800 mb-1">Important Notice</h4>
                <p className="text-sm text-amber-700/80">
                  Dates mentioned in the CIE calendar are tentative and subject to change based on university notifications.
                  Students are advised to check the department notice board regularly.
                </p>
              </div>
            </div>

          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <CheckCircle size={20} className="text-[#FFAE50]" />
                Evaluation Components
              </h3>
              <ul className="space-y-4 relative z-10 text-sm text-cyan-50">
                <li className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#FFAE50] font-bold">1</div>
                  <span>Unit Tests & Surprise Tests</span>
                </li>
                <li className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#FFAE50] font-bold">2</div>
                  <span>Home Assignments</span>
                </li>
                <li className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#FFAE50] font-bold">3</div>
                  <span>Seminars & Presentations</span>
                </li>
                <li className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#FFAE50] font-bold">4</div>
                  <span>Project Work & Field Visits</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
              <h3 className="font-bold text-[#234E70] mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    Examination Cell
                  </a>
                </li>
                <li>
                  <a href="#" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    University Exam Timetable
                  </a>
                </li>
                <li>
                  <a href="#" className="block p-3 rounded-lg bg-slate-50 hover:bg-[#0097B2]/10 hover:text-[#0097B2] transition-colors font-medium text-slate-700">
                    Results & Marksheets
                  </a>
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
