"use client";

import { useState } from "react";
import {
  FileText
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function IIQAUndertakingPage() {
  const [activeTab, setActiveTab] = useState("undertaking");

  const TABS = [
    { id: "undertaking", label: "Undertaking", icon: <FileText size={18} /> },
  ];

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
              IIQA Undertaking
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Internal Quality Assurance Cell (IQAC)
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

        <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
              <div className="flex flex-col gap-1.5">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                                            w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                            ${activeTab === tab.id
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                                        `}
                  >
                    <span className={`transition-all duration-300 ${activeTab === tab.id ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                      {tab.icon}
                    </span>
                    <span className="flex-grow">{tab.label}</span>
                    {activeTab === tab.id && (
                      <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full animate-pulse shadow-[0_0_8px_#FFAE50]"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CONTENT AREA */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 min-h-[600px] border border-gray-100 relative overflow-hidden">

              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0097B2]/5 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

              <div className="animate-fade-in-up relative z-10">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-[#234E70] mb-2 flex items-center gap-3">
                      Undertaking
                      <span className="text-sm font-medium text-[#0097B2] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100 uppercase tracking-widest">
                        Universities / Colleges
                      </span>
                    </h2>
                  </div>

                  {/* Content */}
                  <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100 text-gray-700 leading-relaxed text-justify relative">

                    <p className="mb-6 text-lg font-medium text-[#234E70]">
                      This is to declare that <strong>Arts and Commerce College, Nagthane, Tal &amp; Dist: Satara – 415519</strong> adheres to the provisions of Statutory Regulatory Authorities (SRA) like UGC, AICTE, MCI, DCI, INC, AYUSH, PCI, BCI, and others as applicable to the institution and also undertakes to adhere to changes, if any, from time to time.
                    </p>

                    <div className="bg-white p-6 rounded-xl border-l-4 border-[#FFAE50] shadow-sm mb-8">
                      <p className="font-bold text-[#234E70] text-lg mb-1">
                        Further this is to declare and undertake that:
                      </p>
                    </div>

                    <ol className="space-y-4">
                      {[
                        "The institution has valid approval / University affiliation for all the programme offered by the institution.",
                        "The institution has obtained necessary approval / permission / recognition from appropriate SRA as under law and is valid / applied for renewal as applicable.",
                        "The information / responses provided in IIQA online are genuine and valid.",
                        "At the time of submission of IIQA, it is certified that the institution is not debarred or made ineligible for further renewal of affiliation / recognition by any competent authority or court of law.",
                        "The students who have graduated from this institution have been issued degree / PG certificate from legally designated authorities.",
                        "No governing body has declared the institution as an illegal entity.",
                        "The institution undertakes to inform NAAC of any changes in the status indicated during / after submission of IIQA till the validation of the accreditation status bestowed upon them.",
                        "The IIQA has been prepared and submitted online from within the institution with an IP address 192.168.10.130 of computer belonging to the institution.",
                        "Acceptance of IIQA by NAAC is only provisional and the onus of adhering to eligibility norms lies with the institution.",
                        "The institutional website is fully functional."
                      ].map((item, idx) => (
                        <li key={idx} className="flex gap-4 group/li">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#E6F3FF] text-[#0097B2] font-black flex items-center justify-center text-sm border border-[#E6F3FF] group-hover/li:bg-[#0097B2] group-hover/li:text-white transition-colors duration-300">
                            {idx + 1}
                          </span>
                          <span className="mt-1 font-medium text-slate-600 group-hover/li:text-slate-800 transition-colors">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ol>

                    {/* Highlight Box */}
                    <div className="mt-10 bg-amber-50 border border-amber-100 p-6 rounded-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-amber-100/50 rounded-bl-full -mr-4 -mt-4"></div>
                      <p className="text-amber-800 font-medium italic relative z-10 text-center">
                        &quot;In case information provided is found to be contrary to the fact, it shall result in cancellation of NAAC grading along with initiation of legal action. It will be the total responsibility of the institution to substantiate claims made in its application to the satisfaction of NAAC whenever called for.&quot;
                      </p>
                    </div>

                    {/* Date */}
                    <div className="mt-8 flex justify-end">
                      <div className="bg-[#234E70] text-white px-6 py-2 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-[#234E70]/20">
                        Date: 30 December 2021
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
