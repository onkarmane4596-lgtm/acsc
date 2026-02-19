"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from 'react';

export default function POsPSOsCOsPage() {
  const [loading, setLoading] = useState(true);

  // एकच PDF लिंक
  const pdfUrl = "/pdf/syllabus/POs-PSOs-COs.pdf";

  useEffect(() => {
    setLoading(false);
  }, []);

  const handlePdfClick = () => {
    window.open(pdfUrl, "_blank");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      {/* Title Section */}
      <div className="relative text-white py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80"></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center px-4">
          <h1 className="text-3xl font-bold">POs, PSOs & COs</h1>
          <a
            href="/Academics"
            className="inline-flex items-center gap-2 px-3 py-2 mt-3 rounded-md bg-white/20 hover:bg-white/30 text-white text-sm"
          >
            Back to Academics
          </a>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF]">
        <div className="max-w-4xl mx-auto px-4 py-10">

          {/* Single PDF Card */}
          <div
            onClick={handlePdfClick}
            className="bg-white border-2 border-[#234E70] rounded-lg p-6 shadow-md cursor-pointer hover:shadow-xl hover:border-[#FFAE50] hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-xl font-bold text-[#234E70] mb-2">
              View POs, PSOs & COs PDF
            </h3>
            <div className="flex items-center text-[#0097B2] font-medium">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
              Click to Open PDF
            </div>
          </div>

          {/* Info Box */}
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
