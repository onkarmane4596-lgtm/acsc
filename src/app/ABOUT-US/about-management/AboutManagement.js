"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

import {
  Users,
  Briefcase,
  UserCheck,
  Layers,
  Target,
  TrendingUp,
  ShieldCheck
} from "lucide-react";

export default function AboutManagement() {
  const managementLevels = [
    {
      level: "Governing Body",
      icon: Users,
      color: "blue",
      members: [
        { name: "President", role: "Chief Executive" },
      ],
    },
    {
      level: "Executive Committee",
      icon: Layers,
      color: "emerald",
      members: [
        { name: "Secretary", role: "Administrative Head" },
        { name: "Treasurer", role: "Financial Head" },
        { name: "Vice President", role: "Operations" },
      ],
    },
    {
      level: "Academic Leadership",
      icon: GraduationCap,
      color: "orange",
      members: [
        { name: "Principal", role: "Academic Head" },
        { name: "Vice Principal", role: "Academic Support" },
      ],
    },
    {
      level: "Departmental Heads",
      icon: Briefcase,
      color: "purple",
      members: [
        { name: "Arts Department", role: "HOD" },
        { name: "Commerce Department", role: "HOD" },
        { name: "Science Department", role: "HOD" },
      ],
    },
  ];

  // Helper component for Icon
  const LevelIcon = ({ icon: Icon, color }) => {
    return <Icon size={24} className={`text-${color}-600`} />;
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
              About Management
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Leadership & Organizational Structure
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

        <div className="max-w-7xl mx-auto px-4 mt-12 space-y-12">

          {/* Introduction */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <UserCheck size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#234E70] mb-2">Governance & Leadership</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                The management of Shri Swami Vivekanand Shikshan Sanstha ensures transparent governance,
                academic independence, and progressive development. Our leadership structure is designed to
                foster innovation while staying rooted in our founding principles.
              </p>
            </div>
          </div>

          {/* Organogram */}
          <div className="relative">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-3 uppercase tracking-wider">
                Hierarchy
              </span>
              <h2 className="text-3xl font-black text-[#234E70]">Organizational Structure</h2>
            </div>

            <div className="space-y-12 relative z-10">
              {/* Vertical Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-100 -z-10 hidden lg:block transform -translate-x-1/2"></div>

              {managementLevels.map((level, index) => (
                <div key={index} className="relative">
                  <div className="flex justify-center mb-6">
                    <div className={`inline-flex items-center gap-2 px-6 py-2 rounded-full border shadow-sm bg-white z-10 border-${level.color}-100 text-${level.color}-700`}>
                      {/* <level.icon size={18} /> */}
                      <span className="font-bold uppercase text-sm tracking-wide">{level.level}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-6">
                    {level.members.map((member, mIndex) => (
                      <div key={mIndex} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 w-full max-w-xs text-center hover:-translate-y-1 transition-transform duration-300">
                        <div className={`w-12 h-12 bg-${level.color}-50 text-${level.color}-600 rounded-full flex items-center justify-center mx-auto mb-4`}>
                          <UserCheck size={20} />
                        </div>
                        <h4 className="font-bold text-[#234E70] text-lg mb-1">{member.name}</h4>
                        <p className="text-sm font-medium text-slate-500">{member.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bold text-lg text-[#234E70] mb-2">Transparency</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Upholding the highest standards of integrity and openness in all administrative decisions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Target size={24} />
              </div>
              <h3 className="font-bold text-lg text-[#234E70] mb-2">Excellence</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Relentless pursuit of academic quality and student-centric support systems.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <TrendingUp size={24} />
              </div>
              <h3 className="font-bold text-lg text-[#234E70] mb-2">Visionary</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Long-term strategic planning to adapt to changing educational landscapes.
              </p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

// Missing component was causing build error, added simple mock for now if not imported
import { GraduationCap } from "lucide-react";
