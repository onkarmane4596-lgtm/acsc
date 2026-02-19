"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import {
  Users,
  Briefcase,
  GraduationCap,
  UserCheck,
  Building2,
  Award
} from "lucide-react";

export default function CDCPage() {
  // CDC Members Data
  const cdcMembers = [
    {
      name: "Principal Abhaykumar Salunkhe",
      position: "Chairman",
      category: "Leadership",
      role_detail: "Management Representative"
    },
    {
      name: "Principal Mrs. Shubhangi Gawade",
      position: "Secretary",
      category: "Leadership",
      role_detail: "Management Representative"
    },
    {
      name: "Captain Dr. Mahesh Gaikwad",
      position: "Principal of the College",
      category: "Leadership",
      role_detail: "Ex-Officio Secretary"
    },
    {
      name: "Dr. R. M. Kamble",
      position: "Head of the Department",
      category: "Academic",
      role_detail: "Faculty Representative"
    },
    {
      name: "Dr. G. D. Gabhale",
      position: "Teacher Representative",
      category: "Academic",
      role_detail: "Faculty Representative"
    },
    {
      name: "Mr. S. B. Nilakhe",
      position: "Teacher Representative",
      category: "Academic",
      role_detail: "Faculty Representative"
    },
    {
      name: "Dr. J. A. Uthale",
      position: "Woman Teacher Representative",
      category: "Academic",
      role_detail: "Faculty Representative"
    },
    {
      name: "Dr. S. S. Patil",
      position: "Coordinator, IQAC",
      category: "Academic",
      role_detail: "IQAC Representative"
    },
    {
      name: "Mr. T. S. Mohite",
      position: "Non-Teaching Representative",
      category: "Administrative",
      role_detail: "Staff Representative"
    },
    {
      name: "Mr. Yashwant Hari Salunkhe",
      position: "Social Activist Representative",
      category: "External",
      role_detail: "Community Expert"
    },
    {
      name: "Prin. Suhas Salunkhe",
      position: "Education Representative",
      category: "External",
      role_detail: "Education Expert"
    },
    {
      name: "Mr. Manohar Maruti Salunkhe",
      position: "Industrialist Representative",
      category: "External",
      role_detail: "Industry Expert"
    },
    {
      name: "Prin. Dr. A. A. Karande",
      position: "Research Representative",
      category: "External",
      role_detail: "Research Expert"
    },
    {
      name: "",
      position: "President of the Student Council",
      category: "Student",
      role_detail: "Student Administrator"
    },
    {
      name: "",
      position: "Secretary of the Student Council",
      category: "Student",
      role_detail: "Student Administrator"
    },
  ];

  // Group members by category
  const groupedMembers = {
    Leadership: { title: "Leadership", icon: Award, color: "blue", members: cdcMembers.filter((m) => m.category === "Leadership") },
    Academic: { title: "Academic Representatives", icon: GraduationCap, color: "emerald", members: cdcMembers.filter((m) => m.category === "Academic") },
    Administrative: { title: "Administrative Staff", icon: Briefcase, color: "orange", members: cdcMembers.filter((m) => m.category === "Administrative") },
    External: { title: "External Experts", icon: Building2, color: "purple", members: cdcMembers.filter((m) => m.category === "External") },
    Student: { title: "Student Council", icon: Users, color: "pink", members: cdcMembers.filter((m) => m.category === "Student") },
  };

  const tenure = "September 2023 - August 2028";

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
              College Development Committee
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Strategic Planning & Institutional Development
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
        <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Committee</p>
                <h3 className="text-xl font-bold text-[#234E70]">{cdcMembers.filter(m => m.name).length} Members</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <Award size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Tenure</p>
                <h3 className="text-lg font-bold text-[#234E70]">2023 - 2028</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                <UserCheck size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Chairperson</p>
                <h3 className="text-lg font-bold text-[#234E70]">Prin. A. Salunkhe</h3>
              </div>
            </div>
          </div>
        </div>

        {/* TEAM GRID */}
        <div className="max-w-7xl mx-auto px-4 space-y-12">

          {Object.entries(groupedMembers).map(([key, group]) => (
            <div key={key}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 bg-${group.color}-50 text-${group.color}-600 rounded-lg flex items-center justify-center`}>
                  <group.icon size={20} />
                </div>
                <h2 className="text-2xl font-bold text-[#234E70]">{group.title}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.members.map((member, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full bg-${group.color}-50 text-${group.color}-600 flex items-center justify-center flex-shrink-0 font-bold text-sm`}>
                      {member.name ? member.name.charAt(0) : <Users size={16} />}
                    </div>
                    <div>
                      <h3 className={`font-bold text-[#234E70] ${!member.name ? "italic text-slate-400" : ""}`}>
                        {member.name || "To be appointed"}
                      </h3>
                      <p className="text-sm font-semibold text-blue-600 mb-1">{member.position}</p>
                      <p className="text-xs text-slate-500">{member.role_detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </main>

      <Footer />
    </div>
  );
}
