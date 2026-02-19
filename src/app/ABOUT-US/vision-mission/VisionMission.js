"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

import {
  Target,
  Lightbulb,
  Heart,
  Globe,
  ShieldCheck,
  Zap
} from "lucide-react";

export default function VisionMission() {
  const coreValues = [
    {
      title: "Excellence",
      description: "Commitment to academic and institutional excellence in all endeavors",
      icon: AwardIcon,
      color: "blue"
    },
    {
      title: "Integrity",
      description: "Upholding ethical values and transparent practices in all operations",
      icon: ShieldCheck,
      color: "emerald"
    },
    {
      title: "Innovation",
      description: "Embracing new ideas and technologies to enhance learning experiences",
      icon: Lightbulb,
      color: "orange"
    },
    {
      title: "Inclusivity",
      description: "Providing equal opportunities to students from all backgrounds",
      icon: Heart,
      color: "pink"
    }
  ];

  function AwardIcon(props) {
    return <Target {...props} />
  }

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
              Vision & Mission
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Aspirations, Commitments & Core Values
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

        <div className="max-w-7xl mx-auto px-4 mt-16 space-y-12">

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-16 -mt-16 pointer-events-none group-hover:bg-blue-100 transition-colors"></div>

              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
                <Globe size={28} />
              </div>

              <h2 className="text-3xl font-black text-[#234E70] mb-4">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                To be a leading educational institution that empowers students with knowledge, skills, and values
                to become responsible global citizens. We aspire to create an inclusive learning environment that
                fosters innovation, critical thinking, and holistic development.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full -mr-16 -mt-16 pointer-events-none group-hover:bg-orange-100 transition-colors"></div>

              <div className="w-14 h-14 bg-orange-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-200">
                <Target size={28} />
              </div>

              <h2 className="text-3xl font-black text-[#234E70] mb-4">Our Mission</h2>
              <ul className="space-y-4">
                {[
                  "Provide quality education through innovative teaching methodologies.",
                  "Foster holistic development: intellectual, emotional, and social.",
                  "Promote research, innovation, and entrepreneurship.",
                  "Cultivate social responsibility and environmental consciousness.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Zap size={12} fill="currentColor" />
                    </div>
                    <span className="text-slate-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <div className="text-center mb-10">
              <span className="inline-block px-3 py-1 bg-[#234E70]/10 text-[#234E70] rounded-full text-sm font-bold mb-3 uppercase tracking-wider">
                Principles
              </span>
              <h2 className="text-3xl font-black text-[#234E70]">Core Values</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((value, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow text-center group">
                  <div className={`w-12 h-12 mx-auto bg-${value.color}-50 text-${value.color}-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-${value.color}-600 group-hover:text-white transition-colors`}>
                    <value.icon size={24} />
                  </div>
                  <h3 className="font-bold text-lg text-[#234E70] mb-2">{value.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Commitment Banner */}
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="max-w-3xl mx-auto relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Pledge</h3>
              <p className="text-lg text-cyan-50 leading-relaxed">
                Following the path of <span className="font-bold text-white">Saint Shri Swami Vivekananda</span>,
                we are committed to truth, character, and selfless service. We strive to provide quality education
                to students from all sections of society, ensuring education remains a tool for social transformation.
              </p>
            </div>
            {/* Decorative background pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:32px_32px]"></div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
