"use client";

import { useState } from "react";
import {
  Lightbulb,
  Shield,
  Copyright,
  Search,
  Users
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

const activities = [
  {
    id: 1,
    title: "Intellectual Property Rights (IPR)",
    resourcePerson: "Dr. L. N. Ghadage",
    date: "07 September 2019",
    image: "/ipr1.png",
    category: "Workshop"
  },
  {
    id: 2,
    title: "Intellectual Property Rights (IPR)",
    resourcePerson: "Dr. J .F. Patil",
    date: "04 Febuary 2021",
    image: "/ipr2.png",
    category: "Seminar"
  },
];

export default function IPRActivityPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const totalEvents = activities.length;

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
              IPR Activity
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Fostering Innovation & Protection of Intellectual Property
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
                <Copyright size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Workshops</p>
                <h3 className="text-xl font-bold text-[#234E70]">IPR Awareness</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Lightbulb size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Innovation</p>
                <h3 className="text-xl font-bold text-[#234E70]">Student Ideas</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Shield size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Protection</p>
                <h3 className="text-xl font-bold text-[#234E70]">Patents & Rights</h3>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* GALLERY AREA */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#234E70] flex items-center gap-2">
                  <Users className="text-[#0097B2]" />
                  Events Gallery
                </h2>
                <span className="bg-[#234E70]/5 text-[#234E70] px-3 py-1 rounded-full text-xs font-bold border border-[#234E70]/10">
                  {totalEvents} Activities
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="group relative rounded-2xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white"
                  >
                    <div className="aspect-video overflow-hidden relative">
                      <div className="absolute inset-0 bg-slate-200 animate-pulse"></div>
                      <img
                        src={activity.image}
                        alt={activity.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative z-10"
                      />
                      <div className="absolute top-3 left-3 z-20 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded shadow text-slate-700">
                        {activity.date}
                      </div>

                      {/* Overlay */}
                      <div className="absolute inset-0 z-20 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          onClick={() => setSelectedImage(activity.image)}
                          className="bg-white text-[#234E70] px-4 py-2 rounded-full font-bold shadow-lg transform scale-90 group-hover:scale-100 transition-transform flex items-center gap-2"
                        >
                          <Search size={16} />
                          View Image
                        </button>
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-[#234E70] leading-snug mb-1 line-clamp-2" title={activity.title}>
                        {activity.title}
                      </h3>
                      <p className="text-sm text-slate-500">
                        <span className="font-semibold text-[#0097B2]">Resource:</span> {activity.resourcePerson}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <Lightbulb size={20} className="text-[#FFAE50]" />
                IPR Cell
              </h3>
              <p className="text-cyan-50 text-sm mb-4 relative z-10 leading-relaxed">
                The Intellectual Property Rights (IPR) Cell creates awareness about patents, copyrights, and trademarks among faculty and students.
              </p>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm relative z-10 border border-white/10">
                <h4 className="font-bold text-[#FFAE50] mb-2 text-sm">Objectives</h4>
                <ul className="text-sm space-y-2 text-white/90">
                  <li className="flex gap-2">
                    <span className="text-[#0097B2]">•</span> Conduct workshops on IPR
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#0097B2]">•</span> Assist in filing patents
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#0097B2]">•</span> Encourage commercialization
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              className="w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              alt="Enlarged view"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 bg-white text-slate-900 rounded-full p-2 shadow-lg hover:bg-slate-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
