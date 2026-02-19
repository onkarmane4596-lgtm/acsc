"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Image from "next/image";

import {
  Building2,
  GraduationCap,
  Users,
  MapPin,
  Calendar,
  Award,
  Quote,
  Target
} from "lucide-react";

export default function AboutSanstha() {
  const stats = [
    { number: "70+", label: "Years of Excellence", icon: Calendar, color: "blue" },
    { number: "406", label: "Sanskar Kendras", icon: Building2, color: "emerald" },
    { number: "9000+", label: "Dedicated Teachers", icon: Users, color: "orange" },
    { number: "11", label: "Districts Covered", icon: MapPin, color: "purple" },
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
              About Sanstha
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Shri Swami Vivekanand Shikshan Sanstha, Kolhapur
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors bg-${stat.color}-50 text-${stat.color}-600 group-hover:bg-${stat.color}-600 group-hover:text-white`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#234E70]">{stat.number}</h3>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-16 space-y-12">

          {/* Sanstha Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/app/sanstha.jpeg"
                  alt="Shri Swami Vivekanand Shikshan Sanstha"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-sm font-bold uppercase tracking-widest mb-1 text-[#FFAE50]">HQ: Kolhapur</p>
                  <h3 className="text-2xl font-bold">Center of Education</h3>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#0097B2]/10 rounded-full -z-10"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#FFAE50]/10 rounded-full -z-10"></div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1 bg-[#234E70]/10 text-[#234E70] rounded-full text-sm font-bold mb-4">
                Established 1954
              </span>
              <h2 className="text-3xl lg:text-4xl font-black text-[#234E70] mb-6 leading-tight">
                Fostering Education, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0097B2] to-[#234E70]">
                  Knowledge & Culture
                </span>
              </h2>

              <div className="prose prose-lg text-slate-600 mb-6">
                <p>
                  Shri Swami Vivekanand Shikshan Sanstha is one of Maharashtra's premier educational institutions,
                  founded by the great visionary <span className="font-bold text-[#234E70]">Shikshanmaharshi Dr. Bapuji Salunkhe</span>.
                </p>
                <p>
                  Starting from a humble beginning at a small temple at the confluence of Krishna and Koyana rivers,
                  the Sanstha has grown into a massive educational network. It operates on the principle of
                  <span className="italic font-semibold text-[#0097B2]"> "Dissemination of Education for Knowledge, Science and Culture"</span>.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="bg-blue-50 px-5 py-3 rounded-lg border-l-4 border-[#0097B2]">
                  <p className="text-sm font-bold text-[#234E70]">Motto</p>
                  <p className="text-blue-700 italic">"Gnyan, Vidnyan ani Susanskaryasathi Shikshanprasar"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Impact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target size={28} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#234E70] mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                To transform lives through quality education, reaching the unreached in rural and hilly areas
                of Maharashtra. We strive to inculcate values of truth, character, and sacrifice among students.
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-lg">
                <GraduationCap size={18} />
                <span>Holistic Development</span>
              </div>
            </div>

            {/* Strength */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users size={28} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#234E70] mb-4">Our Strength</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                The Sanstha is powered by thousands of <span className="font-semibold text-[#234E70]">Gurudev Karyakartas</span>
                (devoted workers) who carry forward the mission with selfless dedication and unwavering commitment.
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 bg-orange-50 px-4 py-2 rounded-lg">
                <Users size={18} />
                <span>9000+ Team Members</span>
              </div>
            </div>
          </div>

          {/* Prayer Section */}
          <div className="bg-gradient-to-br from-[#234E70] to-[#1a3d56] rounded-3xl overflow-hidden relative text-white">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6">
                  <Quote className="text-[#FFAE50]" size={32} />
                  <h3 className="text-2xl font-bold">Sanstha Prarthana</h3>
                </div>

                <p className="text-cyan-100 text-lg leading-relaxed italic mb-8">
                  "Our prayer is the soul of our institution. It reminds every student and staff member of their
                  duty towards society, nation, and humanity. It unites us in our common goal of enlightenment."
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border-2 border-[#FFAE50] p-1">
                    <div className="w-full h-full bg-[#FFAE50] rounded-full flex items-center justify-center text-[#234E70] font-bold text-xs">
                      9th
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-white">June 9th</p>
                    <p className="text-sm text-cyan-200">Annual Celebration Day</p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[300px] lg:min-h-full bg-black/20">
                <Image
                  src="/app/Prarthana.jpeg"
                  alt="Sanstha Prayer"
                  fill
                  className="object-contain p-8"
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
