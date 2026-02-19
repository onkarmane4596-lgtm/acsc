"use client";

import { useState } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CollaborationPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("mous");

  const navItems = [
    { id: "mous", name: "MoUs" },
    { id: "linkages", name: "Linkages" },
  ];

  const descriptions = {
    mous: "Memoranda of Understanding with institutions and industry.",
    linkages: "Academic and industry linkages.",
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="md:hidden w-8"></div>
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">COLLABORATION</h1>
            <button onClick={() => setIsSidebarOpen((o) => !o)} className="md:hidden inline-flex items-center px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FFAE50]" aria-label="Toggle sidebar" aria-expanded={isSidebarOpen}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
        </div>
      </div>

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <aside className={`md:col-span-3 bg-white rounded-lg shadow border border-gray-200 overflow-hidden ${isSidebarOpen ? "block" : "hidden"} md:block`}>
              <nav className="divide-y divide-gray-100">
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => setSelected(item.id)} className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors ${selected === item.id ? "bg-[#FFAE50] text-white" : "text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"}`} aria-current={selected === item.id ? "page" : undefined}>
                    <span>{item.name}</span>
                    <span className={`inline-flex w-2 h-2 rounded-full ${selected === item.id ? "bg-white" : "bg-[#B6862C] opacity-60"}`}></span>
                  </button>
                ))}
              </nav>
            </aside>

            <section className="md:col-span-9">
              <div className="bg-white rounded-lg border border-gray-200 shadow p-4 sm:p-6 animate-slideIn">
                <div className="animate-fadeIn">
                  <h2 className="text-lg sm:text-xl font-semibold text-[#234E70] mb-2">{navItems.find(n=>n.id===selected)?.name}</h2>
                  <p className="text-sm sm:text-base text-gray-700">{descriptions[selected]}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


