"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
  Trophy,
  Medal,
  Star,
  TrendingUp
} from "lucide-react";

// B.A. Roll of Toppers
const baData = [
  { year: 2003, name: "कु. नाटे शिला जिवराज", percent: "64.99%", subject: "इंग्रजी" },
  { year: 2004, name: "कु. साळुंखे अर्चना उत्तम", percent: "63.28%", subject: "हिंदी" },
  { year: 2005, name: "बनकर विकास जगनाथ", percent: "67.08%", subject: "अर्थशास्त्र" },
  { year: 2006, name: "कु. काटकर मनीषा निवृत्ती", percent: "64.49%", subject: "समाजशास्त्र" },
  { year: 2007, name: "कु. शिंगडे पूनम विलास", percent: "63.56%", subject: "मराठी" },
  { year: 2008, name: "कु. कदम माधुरी संभाजी", percent: "67.22%", subject: "अर्थशास्त्र" },
  { year: 2009, name: "कु. मोहिते लता शिवाजी", percent: "68.83%", subject: "इतिहास" },
  { year: 2010, name: "कु. रांजणे कोमल सर्जेराव", percent: "75.33%", subject: "इंग्रजी" },
  { year: 2011, name: "कु. पडलकर अनिता तुकाराम", percent: "75.40%", subject: "मराठी" },
  { year: 2012, name: "कु. साळुंखे पल्लवी अनिल", percent: "68.39%", subject: "समाजशास्त्र" },
  { year: 2013, name: "कु. नावकर निलम मालती", percent: "69.40%", subject: "मराठी" },
  { year: 2014, name: "साळुंखे कमलेश संभाजी", percent: "68.22%", subject: "राज्यशास्त्र" },
  { year: 2015, name: "कु. घाटगे शीतल लक्ष्मण", percent: "68.00%", subject: "इतिहास" },
  { year: 2016, name: "कु. देशमुख माधुरी परशराम", percent: "70.23%", subject: "अर्थशास्त्र" },
  { year: 2017, name: "कु. लोरे अनिता तानाजी", percent: "67.40%", subject: "राज्यशास्त्र" },
  { year: 2018, name: "कु. घोरपडे संगीता दत्तात्रय", percent: "65.20%", subject: "राज्यशास्त्र" },
  { year: 2019, name: "कु. चव्हाण प्राजक्ता रामचंद्र", percent: "68.00%", subject: "अर्थशास्त्र" },
  { year: 2020, name: "कु. सुतार शिरीन अब्दुल", percent: "68.00%", subject: "अर्थशास्त्र" },
  { year: 2021, name: "पवार सुषांत सुनील", percent: "90.00%", subject: "हिंदी" },
];

// B.Com. Roll of Toppers
const bcomData = [
  { year: 2003, name: "कु. बेडे कविता मोहनराव", percent: "58.08%" },
  { year: 2004, name: "कु. पवार सुरेखा रघुनाथ", percent: "56.40%" },
  { year: 2005, name: "कु. यादव रेखा वामन", percent: "60.91%" },
  { year: 2006, name: "जाधव किरणकुमार मधुकर", percent: "60.40%" },
  { year: 2007, name: "कु. कदम जयश्री मोहन", percent: "55.97%" },
  { year: 2008, name: "कु. वाळके सिमा भिमराव", percent: "58.19%" },
  { year: 2009, name: "कु. बनसोडे भाग्यश्री सदाशिव", percent: "57.22%" },
  { year: 2010, name: "कु. चव्हाण धनश्री बाळकृष्ण", percent: "66.69%" },
  { year: 2011, name: "कु. भोसले प्रियंका विठ्ठल", percent: "64.78%" },
  { year: 2012, name: "कु. पवार वसुंधरा रामचंद्र", percent: "68.00%" },
  { year: 2013, name: "कु. शिंदे प्रियंका शंकर", percent: "68.00%" },
  { year: 2014, name: "कु. दुबळे पूनम राजेंद्र", percent: "68.39%" },
  { year: 2015, name: "कु. पवार रोशना नारायण", percent: "68.78%" },
  { year: 2016, name: "कु. साळुंखे पूजा संजय", percent: "68.00%" },
  { year: 2017, name: "कु. शिंदे पितांली भाऊदास", percent: "67.05%" },
  { year: 2018, name: "कु. नलवडे शुभांगी दत्तात्रय", percent: "72.22%" },
  { year: 2019, name: "कु. कदम रूपाली प्रकाश", percent: "68.40%" },
  { year: 2020, name: "साळुंखे अर्जुन यशवंत", percent: "64.00%" },
];

export default function MeritoriousStudentsPage() {
  const [tab, setTab] = useState("BA");
  const data = tab === "BA" ? baData : bcomData;

  // Stats for the active tab
  const highestScore = Math.max(...data.map(d => parseFloat(d.percent)));
  const totalStudents = data.length;
  const recentTopper = data[data.length - 1];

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
              Roll of Honour
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Celebrating Academic Excellence & Meritorious Students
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
                <Trophy size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Toppers</p>
                <h3 className="text-xl font-bold text-[#234E70]">{totalStudents}</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <TrendingUp size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Highest Score</p>
                <h3 className="text-xl font-bold text-[#234E70]">{highestScore}%</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Star size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Latest Topper</p>
                <h3 className="text-xl font-bold text-[#234E70] truncate max-w-[150px]" title={recentTopper.name}>{recentTopper.name}</h3>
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
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#234E70] flex items-center gap-2">
                  <Medal className="text-[#0097B2]" />
                  Meritorious Students
                </h2>

                {/* Tab Switcher */}
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setTab("BA")}
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${tab === "BA" ? "bg-white text-[#234E70] shadow-sm" : "text-slate-500 hover:text-slate-700"
                      }`}
                  >
                    B.A.
                  </button>
                  <button
                    onClick={() => setTab("BCOM")}
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${tab === "BCOM" ? "bg-white text-[#234E70] shadow-sm" : "text-slate-500 hover:text-slate-700"
                      }`}
                  >
                    B.Com.
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full">
                  <thead className="bg-[#234E70] text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Year</th>
                      <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Student Name</th>
                      <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Percent</th>
                      {tab === "BA" && <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Subject</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.map((s, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-bold text-[#234E70]">{s.year}</td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-700">{s.name}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-bold text-xs">
                            {s.percent}
                          </span>
                        </td>
                        {tab === "BA" && <td className="px-6 py-4 text-sm text-slate-600">{s.subject}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <Star size={20} className="text-[#FFAE50]" />
                Recognition
              </h3>
              <p className="text-cyan-50 text-sm mb-4 relative z-10 leading-relaxed">
                The college felicitates meritorious students with the "Star Student Award" and various endowment prizes during the Annual Prize Distribution Ceremony.
              </p>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm relative z-10 border border-white/10">
                <h4 className="font-bold text-[#FFAE50] mb-2 text-sm">Awards Include</h4>
                <ul className="text-sm space-y-2 text-white/90">
                  <li className="flex gap-2">
                    <span className="text-[#0097B2]">•</span> Merit Scholarships
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#0097B2]">•</span> Subject Topper Prizes
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#0097B2]">•</span> Best Student Award
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
              <h3 className="font-bold text-[#234E70] mb-4">View Results</h3>
              <p className="text-sm text-slate-500 mb-4">Check the latest university examination results.</p>
              <Link href="/EXAMINATION/results" className="block w-full text-center px-4 py-2 rounded-lg bg-[#0097B2] text-white hover:bg-[#007f94] transition-colors font-bold shadow-md">
                Check Results
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
