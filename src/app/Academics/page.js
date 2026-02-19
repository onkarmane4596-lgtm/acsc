"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import { useState } from "react";

export default function AcademicsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const navItems = [
    { id: "syllabus", name: "Syllabus" },
    { id: "pos-psos-cos", name: "POs, PSOs & COs" },
    { id: "cross-cutting-issues", name: "Cross-cutting Issues" },
  ];

  const renderContent = () => {
    return (
      <div className="animate-fadeIn">
        <h2 className="text-lg sm:text-xl font-semibold text-[#234E70] mb-2">
          Welcome to Academics
        </h2>
        <p className="text-sm sm:text-base text-gray-700">
          Please select a section from the sidebar to view detailed information about Syllabus,
          POs/PSOs/COs, or Cross-cutting Issues.
        </p>
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Global Header */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Title bar - keep consistent with theme, centered */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center">
            {/* Left spacer for symmetry on mobile */}
            <div className="md:hidden w-8"></div>
            <h1 className="flex-1 text-center text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">
              ACADEMICS
            </h1>
            <button
              onClick={() => setIsSidebarOpen((open) => !open)}
              className="md:hidden inline-flex items-center px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Toggle sidebar"
              aria-expanded={isSidebarOpen}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
          {/* Back to Home Quick Navigation */}
          <div className="mt-3 flex justify-center">
            <Link
              href="/#quick-navigation"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Back to Home Quick Navigation"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 19l-7-7 7-7v4h8v6h-8v4z" />
              </svg>
              <span>Back to Quick Navigation</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main grid with Sidebar and Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Sidebar */}
            <aside
              className={`md:col-span-3 bg-white rounded-lg shadow border border-gray-200 overflow-hidden ${
                isSidebarOpen ? "block" : "hidden"
              } md:block`}
            >
              <nav className="divide-y divide-gray-100">
                <Link
                  href="/Academics/syllabus"
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"
                >
                  <span>Syllabus</span>
                  <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-[#B6862C] opacity-60"></span>
                </Link>
                <Link
                  href="/Academics/pos-psos-cos"
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"
                >
                  <span>POs, PSOs &amp; COs</span>
                  <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-[#B6862C] opacity-60"></span>
                </Link>
                <Link
                  href="/Academics/cross-cutting-issues"
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"
                >
                  <span>Cross-cutting Issues</span>
                  <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-[#B6862C] opacity-60"></span>
                </Link>

                {navItems
                  .filter(
                    (item) =>
                      item.id !== "syllabus" &&
                      item.id !== "pos-psos-cos" &&
                      item.id !== "cross-cutting-issues"
                  )
                  .map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelected(item.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors ${
                        selected === item.id
                          ? "bg-[#FFAE50] text-white"
                          : "text-gray-700 hover:text-[#0097B2] hover:bg-gray-50"
                      }`}
                      aria-current={selected === item.id ? "page" : undefined}
                    >
                      <span>{item.name}</span>
                      {selected === item.id ? (
                        <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-white"></span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-[#B6862C] opacity-60"></span>
                      )}
                    </button>
                  ))}
              </nav>
            </aside>

            {/* Right Content Area */}
            <section className="md:col-span-9">
              <div className="bg-white rounded-lg border border-gray-200 shadow p-4 sm:p-6 animate-slideIn">
                {renderContent()}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
