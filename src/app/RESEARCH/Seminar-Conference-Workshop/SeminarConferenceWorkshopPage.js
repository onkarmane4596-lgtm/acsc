"use client";

import {
  Users,
  CalendarDays,
  Banknote,
  FileText,
  Presentation,
  Download
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

const pdfUrl = "/pdf/3.-Seminar-Conference-Workshop-1.pdf";

const seminarData = [
  {
    sr: 1,
    title: "National Seminar: Arts and Architecture in Medieval India and New Trends in Writing the History",
    department: "History",
    date: "13/09/2015",
    funding: "Self Funded",
    scope: "National"
  },
  {
    sr: 2,
    title: "One Day Multi-Disciplinary National Conference on ‘Human Right’",
    department: "Multi-Disciplinary",
    date: "30/12/2016",
    funding: "Self Funded",
    scope: "National"
  },
  {
    sr: 3,
    title: "National Conference, Dept. of Economics (ICSSR)",
    department: "Economics",
    date: "15/02/2018",
    funding: "ICSSR, UGC",
    scope: "National"
  },
  {
    sr: 4,
    title: "National Conference, Dept. of Commerce",
    department: "Commerce",
    date: "15/02/2018",
    funding: "Self Funded",
    scope: "National"
  },
  {
    sr: 5,
    title: "Dimensions of the Rural Development in India after the Independence",
    department: "Economics",
    date: "22/02/2019",
    funding: "ICSSR, UGC",
    scope: "National"
  },
  {
    sr: 6,
    title: "Problems And Dimensions Of Urban Transformation",
    department: "Geography",
    date: "17/04/2021",
    funding: "Self Funded",
    scope: "National"
  },
  {
    sr: 7,
    title: 'Certificate Course in Spoken Communication in English (Career Oriented Programme)',
    department: "English",
    date: "15/07/2015 - July 2018",
    funding: "UGC",
    scope: "Certificate"
  },
  {
    sr: 8,
    title: "Workshop on Revised Syllabus, B.A. Part-III",
    department: "History",
    date: "21/08/2015",
    funding: "University",
    scope: "Workshop"
  },
  {
    sr: 9,
    title: "Revised Syllabus B.A. Part-III Workshop",
    department: "Hindi",
    date: "21/08/2015",
    funding: "University",
    scope: "Workshop"
  },
];

export default function SeminarConferenceWorkshopPage() {
  // Calculate Stats
  const totalEvents = seminarData.length;
  const fundedByUGC = seminarData.filter(i => i.funding.includes("UGC") || i.funding.includes("ICSSR")).length;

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
            <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
              Seminars & Conferences
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Fostering Academic Exchange & Research Innovation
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
                <Presentation size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Events</p>
                <h3 className="text-3xl font-bold text-[#234E70]">{totalEvents}</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Banknote size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Funded Projects</p>
                <h3 className="text-3xl font-bold text-[#234E70]">{fundedByUGC}</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Users size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Key Agencies</p>
                <h3 className="text-xl font-bold text-[#234E70]">UGC, ICSSR</h3>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-12 space-y-12">

          {/* Intro & Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0097B2]/10 to-transparent rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>

                <h2 className="text-2xl font-bold text-[#234E70] mb-4">Academic Discourse & Workshops</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  The college actively organizes national-level seminars, conferences, and workshops to promote research culture and provide a platform for intellectual exchange. These events are often supported by funding agencies like UGC and ICSSR, covering diverse topics from Humanities to Social Sciences.
                </p>

                <div className="flex flex-wrap gap-3">
                  <span className="bg-[#234E70]/5 text-[#234E70] px-3 py-1 rounded-lg text-sm font-semibold border border-[#234E70]/10">History</span>
                  <span className="bg-[#234E70]/5 text-[#234E70] px-3 py-1 rounded-lg text-sm font-semibold border border-[#234E70]/10">Economics</span>
                  <span className="bg-[#234E70]/5 text-[#234E70] px-3 py-1 rounded-lg text-sm font-semibold border border-[#234E70]/10">Human Rights</span>
                  <span className="bg-[#234E70]/5 text-[#234E70] px-3 py-1 rounded-lg text-sm font-semibold border border-[#234E70]/10">Urban Transformation</span>
                </div>
              </div>

              {/* TABLE */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
                <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                  <h3 className="text-white font-bold text-lg flex items-center gap-2">
                    <FileText size={20} className="text-[#FFAE50]" />
                    Event Schedule & Details
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-xs uppercase font-bold text-slate-500">
                      <tr>
                        <th className="px-6 py-4">Sr.</th>
                        <th className="px-6 py-4">Event Title</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Funding</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {seminarData.map((item, index) => (
                        <tr key={item.sr} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-6 py-4 font-semibold text-[#234E70]">{item.sr}</td>
                          <td className="px-6 py-4">
                            <div className="font-semibold text-slate-800 mb-1">{item.title}</div>
                            <div className="text-xs text-[#0097B2] font-medium bg-[#0097B2]/10 inline-block px-2 py-0.5 rounded">
                              {item.department} / {item.scope}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap font-medium">{item.date}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${item.funding.includes("Self")
                                ? "bg-slate-100 text-slate-500"
                                : "bg-[#FFAE50]/10 text-[#d97706]"
                              }`}>
                              {item.funding}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* SIDEBAR / PDF SECTION */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-white/20 transition-all"></div>

                <h3 className="text-xl font-bold mb-2 relative z-10">Detailed Report</h3>
                <p className="text-cyan-100 text-sm mb-6 relative z-10">
                  Download the complete documentation, including schedules, speaker lists, and event outcomes.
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
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-2 h-[500px] hidden md:block">
                <iframe
                  src={pdfUrl}
                  className="w-full h-full rounded-xl"
                  title="Seminar PDF Preview"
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
