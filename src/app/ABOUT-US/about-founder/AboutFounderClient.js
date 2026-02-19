"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Image from "next/image";
import {
  School,
  Users,
  BookOpen,
  Award,
  Quote
} from "lucide-react";

export default function AboutFounderClient() {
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
              About Founder
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Shikshanmaharshi Dr. Bapuji Salunkhe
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
                <School size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Establishment</p>
                <h3 className="text-xl font-bold text-[#234E70]">Since 1954</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <BookOpen size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Institutions</p>
                <h3 className="text-xl font-bold text-[#234E70]">330+ Centers</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Users size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Reach</p>
                <h3 className="text-xl font-bold text-[#234E70]">11 Districts</h3>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-16">

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">

              {/* Image Section */}
              <div className="lg:col-span-5 relative bg-slate-100 min-h-[400px] lg:min-h-full">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="relative w-full max-w-sm aspect-[3/4] shadow-2xl rounded-2xl overflow-hidden border-4 border-white transform hover:scale-105 transition-transform duration-500">
                    <Image
                      src="/app/bapuji.jpg"
                      alt="Shikshanmaharshi Dr. Bapuji Salunkhe"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center">
                      <h3 className="font-bold text-xl">Dr. Bapuji Salunkhe</h3>
                      <p className="text-sm opacity-90">Founder</p>
                    </div>
                  </div>
                </div>
                {/* Decorative Patterns */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-[#0097B2]/10 rounded-br-full"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#FFAE50]/10 rounded-tl-full"></div>
              </div>

              {/* Content Section */}
              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-[#234E70]/10 text-[#234E70] rounded-full text-sm font-bold mb-4">
                    Visionary Educationist
                  </span>
                  <h2 className="text-3xl font-black text-[#234E70] mb-2">
                    Shikshanmaharshi Dr. Bapuji Salunkhe
                  </h2>
                  <p className="text-[#0097B2] font-semibold text-lg">
                    Founder of Shri Swami Vivekanand Shikshan Sanstha, Kolhapur
                  </p>
                </div>

                <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                  <p>
                    Dr. Bapuji Salunkhe, born Govindrao Dnyanojirao Salunkhe, founded
                    <span className="font-semibold text-[#234E70]"> Shri Swami Vivekanand Shikshan Sanstha </span>
                    in 1954 with a mission to take education to the doorsteps of the rural masses.
                  </p>
                  <p>
                    His dedication to the upliftment of the poor and downtrodden earned him the title
                    <span className="font-semibold text-[#234E70]"> "Shikshanmaharshi" </span>
                    and the prestigious D.Litt degree from Shivaji University, Kolhapur.
                  </p>
                  <p>
                    Today, the Sanstha operates a vast network of 330+ educational centers, including high schools,
                    junior colleges, and degree colleges, transforming distinct rural areas of Maharashtra.
                  </p>
                </div>

                {/* Quote Box */}
                <div className="mt-8 bg-blue-50 p-6 rounded-2xl relative border-l-4 border-[#FFAE50]">
                  <Quote className="absolute top-4 right-4 text-blue-200" size={40} />
                  <h4 className="font-bold text-[#234E70] mb-2 uppercase tracking-wide text-sm">Our Motto</h4>
                  <p className="text-xl font-serif text-[#234E70] italic relative z-10">
                    "Dissemination of Education for Knowledge, Science and Culture"
                  </p>
                  <p className="text-right text-sm font-bold text-[#0097B2] mt-2">
                    — Shikshanmaharshi Dr. Bapuji Salunkhe
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Philosophy Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-[#234E70] text-white p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-white/10 transition-colors"></div>
              <Award className="text-[#FFAE50] mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-3">Core Values</h3>
              <p className="text-cyan-50 leading-relaxed">
                His philosophy follows the path of Saint Shri Swami Vivekananda — emphasizing truth, character,
                and selfless service. The institution strives to inculcate these values in every student.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
              <Users className="text-[#0097B2] mb-4" size={32} />
              <h3 className="text-2xl font-bold text-[#234E70] mb-3">Legacy</h3>
              <p className="text-slate-600 leading-relaxed">
                From a humble beginning, the Sanstha has grown into one of Maharashtra's premier educational
                societies, empowering generations of students from rural backgrounds to achieve academic excellence.
              </p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
