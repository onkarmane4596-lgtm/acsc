"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Users,
  ChevronRight,
  ChevronDown,
  LayoutDashboard,
  Award,
  BookOpen,
  Layers,
  TrendingUp,
  Info
} from "lucide-react";

/**
 * StatutoryCommitteesPage.jsx
 * Redesigned to match College Committee Structure exactly.
 * - Sticky Sidebar with Gradient Active State
 * - Corporate Hero Section
 * - Clean Card Layout for Content
 * - Preserves Contact Info for Anti-Ragging
 */

export default function StatutoryCommitteesPage() {
  const [activeGroup, setActiveGroup] = useState("Statutory Bodies"); // default open group
  const [expandedKey, setExpandedKey] = useState("Statutory Bodies::Anti-ragging Committee"); // Default expand Anti-ragging as it has data

  // -----------------------
  // groupedCommittees (for the sidebar)
  // -----------------------
  const groupedCommittees = {
    "Statutory Bodies": [
      "Internal Quality Assurance Cell (IQAC)",
      "College Development Committee (CDC)",
      "Students' Council",
      "Grievance Redressal Committee",
      "Anti-ragging Committee",
      "Anti-sexual Harassment Committee",
      "Special Cell Standing Committee",
      "Research and Development Cell",
    ]
  };

  // -----------------------
  // Full committees data
  // -----------------------
  const committees = [
    {
      name: "Internal Quality Assurance Cell (IQAC)",
      members: [
        { name: "Capt. Dr. Mahesh Gaikwad, I/C Principal", designation: "Chairperson" },
        { name: "Mr. A. D. Jaibhaye", designation: "Teacher Representative" },
        { name: "Dr. A. D. Jadhav", designation: "Teacher Representative" },
        { name: "Mr. S. K. Atar", designation: "Teacher Representative" },
        { name: "Dr. S. K. Lokhande", designation: "Teacher Representative" },
        { name: "Dr. N. M. Chobe", designation: "Teacher Representative" },
        { name: "Dr. S. D. Pawar", designation: "Teacher Representative" },
        { name: "Prin. Dr. R. V. Shejwal", designation: "Management Representative" },
        { name: "Ms. S. D. Chikane", designation: "Administrative Officer" },
        { name: "Shri. G. H. Salunkhe", designation: "Alumni" },
        { name: "Prin. Dr. A. A. Karande", designation: "Stakeholder" },
        { name: "Mr. Akshay Sanjay Jedhe", designation: "Industrialist" },
        { name: "Mr. Manohar Maruti Salunkhe", designation: "Member from Local society" },
        { name: "Prin. Ms. Shubhangi Gawade", designation: "Employer" },
        { name: "Dr. S. S. Patil", designation: "Coordinator" },
        { name: "[Empty]", designation: "Student Representative" },
      ]
    },
    {
      name: "College Development Committee (CDC)",
      members: [
        { name: "Prin. Abhaykumar Salunkhe", designation: "Chairperson" },
        { name: "Prin. Ms. Shubhangi Gawade", designation: "Secretary" },
        { name: "Dr. R. M. Kamble", designation: "Head of the Department" },
        { name: "Dr. G. D. Gabhale", designation: "Teacher Representative" },
        { name: "Ms. S. B. Nilakhe", designation: "Teacher Representative" },
        { name: "Ms. J. A. Uthale", designation: "Woman Teacher Representative" },
        { name: "Mr. T. S. Mohite", designation: "Non-Teaching Representative" },
        { name: "Mr. Yashwant Hari Salunkhe", designation: "Social Activist Representative" },
        { name: "Mr. Manohar Maruti Salunkhe", designation: "Industry Representative" },
        { name: "Prin. Suhas Salunkhe", designation: "Education Representative" },
        { name: "Prin. Dr. A. A. Karande", designation: "Research Representative" },
        { name: "N.A.", designation: "President of the Students' Council" },
        { name: "[Empty]", designation: "Secretary of the Students' Council" },
        { name: "Capt. Dr. Mahesh Gaikwad, I/C Principal", designation: "Principal of the College" },
        { name: "Dr. S. S. Patil", designation: "Coordinator, IQAC" },
      ]
    },
    {
      name: "Students' Council",
      members: [
        { name: "Capt. Dr. Mahesh Gaikwad, (I/C Principal)", designation: "Chairperson" },
        { name: "Mr. A. D. Jaibhaye", designation: "Co-Ordinator" },
        { name: "Dr. R. M. Kamble", designation: "Member" },
        { name: "Dr. A. D. Jadhav", designation: "Member" },
        { name: "Dr. J. A. Uthale", designation: "Member" },
        { name: "Mr. S. K. Atar", designation: "Member" },
        { name: "Dr. N. M. Chobe", designation: "Member" },
        { name: "Dr. S. S. Patil", designation: "Member" },
        { name: "Dr. L. B. Dodmani", designation: "Member" },
        { name: "Dr. S. K. Lokhande", designation: "Member" },
        { name: "Dr. G. D. Gabhale", designation: "Member" },
        { name: "Mr. S. B. Nilakhe", designation: "Member" },
        { name: "Ms. P. B. Patil", designation: "Member" },
        { name: "Ms. S. S. Jadhav", designation: "Member" },
        { name: "Ms. S. M. More", designation: "Member" },
        { name: "All members of student council 2025-2026", designation: "Member" },
      ]
    },
    {
      name: "Grievance Redressal Committee",
      members: [
        { name: "Capt. Dr. Mahesh Gaikwad (I/C Principal)", designation: "Chairperson" },
        { name: "Mr. A. D. Jaibhaye", designation: "Co-Ordinator" },
        { name: "Dr. N. M. Chobe", designation: "Member" },
        { name: "Dr. S. K. Lokhande", designation: "Member" },
        { name: "Ms. J. A. Uthale", designation: "Member" },
        { name: "Ms. A.V. Taware", designation: "Member" },
      ]
    },
    {
      name: "Anti-ragging Committee",
      members: [
        { name: "Capt. Dr. Mahesh Gaikwad (I/C Principal)", designation: "Chairperson" },
        { name: "MR. V. P. Yadav", designation: "Co-Ordinator" },
        { name: "Mr. A. D. Jaibhaye", designation: "Member" },
        { name: "API, Borgaon Police Station, Borgaon", designation: "Member (Police Administration)" },
        { name: "Mr. Sunil Shedge", designation: "Member (Local Media)" },
        { name: "Mr. Uday Chavan", designation: "Member (NGO)" },
        { name: "Mr. Krusnakant Pawar", designation: "Member (Parent Representative)" },
        { name: "Mr. R. N. Dubal", designation: "Member" },
        { name: "[Empty]", designation: "Student Representative, Fresher" },
        { name: "[Empty]", designation: "Student Representative, Seniors" },
      ]
    },
    // { name: "Anti-sexual Harassment Committee", members: [] },
    {
      name: "Special Cell Standing Committee",
      members: [
        { name: "Dr. S. D. Pawar", designation: "Chairperson" },
        { name: "Mr. A. D. Jaibhaye", designation: "Member" },
        { name: "Dr. G. D. Gabhale", designation: "Member" },
        { name: "Dr. S. S. Sondge", designation: "Member" },
        { name: "Mr. R. D. Sankpal", designation: "Member" },
        { name: "Ms. P. B. Patil", designation: "Member" },
        { name: "Ms. A. V. Taware", designation: "Member" },
        { name: "Mr. R. N. Dubal", designation: "Member" },
        { name: "Mr. T. S. Mohite", designation: "Member" },
        { name: "[Empty]", designation: "Student Representative" },
      ]
    },
    {
      name: "Research and Development Cell",
      members: [
        { name: "Dr. A. D. Jadhav", designation: "Chairperson" },
        { name: "Dr. R. M. Kamble", designation: "Member" },
        { name: "Dr. J. A. Uthale", designation: "Member" },
        { name: "Dr. S. S. Patil", designation: "Member" },
        { name: "Dr. N. M. Chobe", designation: "Member" },
        { name: "Dr. S. S. Sondge", designation: "Member" },
        { name: "Ms. M. B. Sutar", designation: "Member" },
        { name: "Ms. A. V. Taware", designation: "Member" },
        { name: "[Empty]", designation: "Student Representative" },
      ]
    },
  ];

  // helper: find committee by name
  const findCommittee = (name) => {
    const c = committees.find((x) => x.name === name);
    return c || { name, members: [] };
  };

  // toggle expanded committee
  const toggleExpanded = (groupName, committeeName) => {
    const key = `${groupName}::${committeeName}`;
    setExpandedKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Topbar />
      <Header />
      <Navbar />

      <main className="flex-grow pb-12 relative z-10">
        {/* HEADER Section (Matching Department View) */}
        <div className="relative overflow-hidden bg-[#234E70] py-10">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
            <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-2 relative z-10 text-center">
            {/* <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/20">
              <Users className="w-8 h-8 text-white" />
            </div> */}
            <h1 className="text-4xl md:text-4xl font-black text-white uppercase tracking-tighter mb-3">
              Statutory Committees
            </h1>
            <div className="flex items-center justify-center gap-4">
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
              <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
            </div>
          </div>

          {/* Decorative abstract shape */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/20 blur-[100px] rounded-full"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/50 blur-[100px] rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* SIDEBAR (Exact Match) */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
              <div className="flex flex-col gap-1.5 h-auto overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 pr-1">
                {Object.keys(groupedCommittees).map((groupName) => {
                  const isActive = activeGroup === groupName;
                  return (
                    <button
                      key={groupName}
                      onClick={() => setActiveGroup(isActive ? null : groupName)}
                      className={`
                        w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                        ${isActive
                          ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                          : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                        }
                      `}
                    >
                      <span className={`transition-all duration-300 ${isActive ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                        {isActive ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                      </span>
                      <span className="flex-grow">{groupName}</span>
                      {isActive && (
                        <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full animate-pulse shadow-[0_0_8px_#FFAE50]"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CONTENT AREA (Exact Match Style) */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 min-h-[600px] border border-gray-100 relative overflow-hidden">
              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0097B2]/5 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

              {!activeGroup ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <Layers className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Select a Category</h3>
                  <p className="text-gray-500 max-w-md mx-auto text-center">
                    Please select a committee category from the sidebar to view detailed member lists.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
                  <div className="flex items-center gap-3 pb-2 border-b border-gray-100 mb-6">
                    <h2 className="text-2xl font-black text-[#234E70] uppercase tracking-tight">{activeGroup}</h2>
                    <span className="bg-[#E6F3FF] text-[#0097B2] text-xs px-3 py-1 rounded-full font-bold ml-auto border border-[#0097B2]/10">
                      {groupedCommittees[activeGroup].length} Committees
                    </span>
                  </div>

                  {/* COMMITTEES LIST */}
                  {groupedCommittees[activeGroup].map((committeeName, idx) => {
                    const committee = findCommittee(committeeName);
                    const key = `${activeGroup}::${committeeName}`;
                    const expanded = expandedKey === key;

                    return (
                      <div
                        key={key}
                        className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 
                          ${expanded
                            ? "shadow-xl border-[#0097B2]/30 ring-1 ring-[#0097B2]/10"
                            : "shadow-sm border-slate-100 hover:shadow-md hover:border-slate-200"
                          }`}
                      >
                        <button
                          onClick={() => toggleExpanded(activeGroup, committeeName)}
                          className="w-full flex items-center justify-between px-6 py-5 text-left bg-white focus:outline-none"
                        >
                          <div className="flex items-center gap-4">
                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black transition-colors shadow-sm
                              ${expanded ? "bg-[#234E70] text-white" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"}`}>
                              {idx + 1}
                            </span>
                            <div>
                              <h3 className={`font-bold text-base md:text-lg transition-colors leading-snug ${expanded ? "text-[#0097B2]" : "text-[#234E70]"}`}>
                                {committeeName}
                              </h3>
                              <p className="text-xs text-slate-400 mt-1 font-bold">
                                {committee.members.length} Members
                              </p>
                            </div>
                          </div>
                          <div className={`p-2 rounded-full transition-transform duration-300 ${expanded ? "bg-blue-50 rotate-180 text-[#0097B2]" : "text-gray-300 bg-gray-50"}`}>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </button>

                        {/* EXPANDED TABLE */}
                        {expanded && (
                          <div className="px-6 pb-6 border-t border-slate-50 bg-slate-50/30">
                            <div className="overflow-x-auto mt-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                              <table className="w-full text-left text-sm">
                                <thead className="bg-[#F8FAFC] text-[#234E70] font-bold text-[10px] uppercase tracking-wider border-b border-slate-200">
                                  <tr>
                                    <th className="px-5 py-3">Member Name</th>
                                    <th className="px-5 py-3">Designation</th>
                                    {/* Only show Contact column if at least one member has contact info */}
                                    {committee.members.some(m => m.contact) && (
                                      <th className="px-5 py-3">Contact No.</th>
                                    )}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {committee.members.length === 0 ? (
                                    <tr>
                                      <td colSpan="3" className="px-5 py-4 text-center text-slate-400 italic">
                                        No members added for this committee yet.
                                      </td>
                                    </tr>
                                  ) : (
                                    committee.members.map((member, mIdx) => {
                                      const isImportant = member.designation && (
                                        member.designation.toLowerCase().includes("chairperson") ||
                                        member.designation.toLowerCase().includes("principal") ||
                                        member.designation.toLowerCase().includes("head")
                                      );

                                      return (
                                        <tr
                                          key={mIdx}
                                          className={`group transition-colors hover:bg-[#E6F3FF]/30`}
                                        >
                                          <td className="px-5 py-3.5 relative">
                                            <div className="flex items-center gap-3">
                                              {isImportant && <div className="w-1 h-6 absolute left-0 top-1/2 -translate-y-1/2 bg-[#0097B2] rounded-r-full shadow-sm"></div>}
                                              <span className={`text-slate-700 font-bold ${isImportant ? "text-[#234E70]" : ""}`}>
                                                {member.name}
                                              </span>
                                            </div>
                                          </td>
                                          <td className="px-5 py-3.5">
                                            <span className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wide
                                              ${isImportant ? "bg-[#0097B2]/10 text-[#0097B2] border border-[#0097B2]/20" : "text-slate-500 bg-slate-100 border border-slate-200"}`}>
                                              {member.designation}
                                            </span>
                                          </td>
                                          {committee.members.some(m => m.contact) && (
                                            <td className="px-5 py-3.5 text-slate-600 font-mono text-xs">
                                              {member.contact || "-"}
                                            </td>
                                          )}
                                        </tr>
                                      );
                                    })
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
