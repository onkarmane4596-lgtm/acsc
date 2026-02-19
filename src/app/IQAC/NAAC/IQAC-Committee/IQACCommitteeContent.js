"use client";

import { useState } from "react";
import {
  Users,
  Target,
  Award
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function IQACCommitteePage() {
  const [activeTab, setActiveTab] = useState("committee");

  const TABS = [
    { id: "committee", label: "Committee Members", icon: <Users size={18} /> },
    { id: "objectives", label: "Objectives", icon: <Target size={18} /> },
  ];

  const committeeMembers = [
    { name: "Capt. Dr. Mahesh Gaikwad", designation: "I/C Principal", role: "Chairperson" },
    { name: "Mr. A. D. Jaibhaye", designation: "Teacher Representative", role: "Member" },
    { name: "Dr. A. D. Jadhav", designation: "Teacher Representative", role: "Member" },
    { name: "Mr. S. K. Atar", designation: "Teacher Representative", role: "Member" },
    { name: "Dr. S. K. Lokhande", designation: "Teacher Representative", role: "Member" },
    { name: "Dr. N. M. Chobe", designation: "Teacher Representative", role: "Member" },
    { name: "Dr. S. D. Pawar", designation: "Teacher Representative", role: "Member" },
    { name: "Prin. Dr. R.V.Shejwal", designation: "Management Representative", role: "Member" },
    { name: "Ms. S. D. Chikane", designation: "Administrative Officer", role: "Member" },
    { name: "Shri. G. H. Salunkhe", designation: "Alumni", role: "Member" },
    { name: "Prin. Dr. A. A. Karande", designation: "Stakeholder", role: "Member" },
    { name: "Mr. Akshay Sanjay Jedhe", designation: "Industrialist", role: "Member" },
    { name: "Mr. Manohar Maruti Salunkhe", designation: "Member from Local Society", role: "Member" },
    { name: "Prin. Ms. Shubhangi Gawade", designation: "Employer", role: "Member" },
    { name: "Dr. S. S. Patil", designation: "Coordinator", role: "Member Secretary" },
    { name: "", designation: "Student Representative", role: "Member" },
  ];

  const objectives = [
    "To develop a system for conscious, consistent and catalytic action to improve the academic and administrative performance of the institution.",
    "To promote measures for institutional functioning towards quality enhancement through internalization of quality culture and institutionalization of best practices.",
    "To facilitate creation of a learner-centric environment conducive to quality education and faculty maturation to adopt the required knowledge and technology for participatory teaching and learning process.",
    "To arrange for feedback response from students, parents and other stakeholders on quality-related institutional processes.",
    "To organize inter and intra institutional workshops, seminars on quality related themes and promotion of quality circles.",
    "To document the various programmes/activities leading to quality improvement.",
    "To act as a nodal agency of the Institution for coordinating quality-related activities, including adoption and dissemination of best practices.",
    "To develop and maintain institutional database for the purpose of maintaining /enhancing the institutional quality.",
    "To prepare the Annual Quality Assurance Report (AQAR) as per guidelines and parameters of NAAC, to be submitted to NAAC."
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
              IQAC Committee
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Internal Quality Assurance Cell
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

                {/* COMMITTEE MEMBERS TAB */}
                {activeTab === "committee" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-3xl font-bold text-[#234E70] mb-2 flex items-center gap-3">
                        Committee Members
                        <span className="text-sm font-medium text-[#0097B2] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100 uppercase tracking-widest">
                          ACADEMIC YEAR 2024-25
                        </span>
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {committeeMembers.map((member, idx) => (
                        <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:border-[#0097B2]/30 transition-all duration-500 group relative overflow-hidden">
                          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#234E70] to-[#0097B2] opacity-0 group-hover:opacity-100 transition-opacity"></div>

                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-[#234E70] group-hover:scale-110 transition-transform duration-500 flex-shrink-0">
                              <Users size={24} />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-[#234E70] leading-tight group-hover:text-[#0097B2] transition-colors">{member.name}</h3>
                              <div className="mt-2 flex flex-wrap gap-2">
                                <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-wider rounded-md">
                                  {member.designation}
                                </span>
                                {member.role && (
                                  <span className="inline-block px-2.5 py-1 bg-[#E6F3FF] text-[#0097B2] text-[10px] font-black uppercase tracking-wider rounded-md">
                                    {member.role}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* OBJECTIVES TAB */}
                {activeTab === "objectives" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-3xl font-bold text-[#234E70] mb-2">
                        Objectives
                      </h2>
                      <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">
                        Goals & Mission of IQAC
                      </p>
                    </div>

                    <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100">
                      <ul className="space-y-4">
                        {objectives.map((obj, idx) => (
                          <li key={idx} className="flex gap-4 group">
                            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white text-[#FFAE50] font-black flex items-center justify-center text-sm border border-slate-100 shadow-sm group-hover:bg-[#FFAE50] group-hover:text-white transition-all duration-300">
                              <Target size={16} />
                            </span>
                            <span className="mt-1 font-medium text-slate-600 group-hover:text-[#234E70] transition-colors leading-relaxed">
                              {obj}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
