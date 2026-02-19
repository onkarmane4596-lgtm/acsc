"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useState } from "react";
import { FiChevronRight, FiFileText } from "react-icons/fi";

export default function AuditCertificationPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("aaa");

  const navItems = [

    { id: "aaa", name: "AAA" },
    { id: "audit", name: "Audited Statements" },
    { id: "utilization", name: "Utilization Statements" },
    // { id: "financial-audit", name: "Financial Audit" },
    // { id: "ag-audit", name: "A. G. Audit" },
    // { id: "green-audit", name: "Green Audit" },
    // { id: "gender-audit", name: "Gender Audit" },
    // { id: "energy-audit", name: "Energy Audit" },
    { id: "iso", name: "ISO" },
    { id: "nirf", name: "NIRF" },
    { id: "aishe", name: "AISHE" },
    { id: "academic", name: "Academic Audit (Shivaji University, Kolhapur)" },
    // { id: "mis", name: "MIS" },
  ];

  // PDF LINKS HERE (edit as needed)
  const pdfLinks = {
    aaa: [
      { title: "AAA Report 2022-23", link: "#" },
      { title: "AAA Report 2023-24", link: "#" },
    ],
    audit: [
      { title: "Audit Report 2022-23", link: "/pdf/audit/Audited-Statement-2022-23_0001_compressed.pdf" },
      { title: "Audit Report 2023-24", link: "/pdf/audit/Audited-Statement-2023-24_0001.pdf" },      
      { title: "Audit Report 2024-25", link: "/pdf/audit/Audited-Statement-2024-25-F_0001_compressed.pdf" },
    ],
    utilization: [
      { title: "Establishment and Monitoring of the IQAC", link: "/pdf/UGCs-IQAC-Grant-under-XII-Plan_0001_compressed.pdf" },
      { title: "Career Oriented Course", link: "/pdf/COC-of-English-Dept._0001_compressed.pdf" },      
      { title: "General Development Assistance", link: "/pdf/GDA_0001_compressed.pdf" },
    ],
    nirf: [
      // { title: "NIRF 2022", link: "" },
      { title: "NIRF 2023", link: "/pdf/nirf/NIRF-2023.pdf" },
      { title: "NIRF 2024", link: "/pdf/nirf/NIRF-2024-Arts-Commerce-College-Nagthane.pdf" },
      { title: "NIRF 2025", link: "/pdf/nirf/NIRF-2025.pdf" },

    ],
    iso: [
      { title: "ISO Certificate", link: "/pdf/11.-ISO-Certificate.pdf" },
    ],
    academic: [
      { title: "Academic Audit Certificate 2020-21", link: "/pdf/SUK-Academic-Audit-2020-21-Certificate_0001.pdf" },
    ],
    aishe: [
      { title: "Audit Report 2022-23", link: "/pdf/aishe/C-11212-Certificate-2022-23.pdf" },
      { title: "Audit Report 2023-24", link: "/pdf/aishe/AIAHE-Certificate-2023-24.pdf" },      
      // { title: "Audit Report 2024-25", link: "" },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#e3f2fd] to-[#f9f9f9]">
      <Topbar />
      <Header />
      <Navbar />

      {/* HEADER SECTION */}
      <div className="relative py-10 shadow-md">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-90"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-bold drop-shadow-lg tracking-wide">
            AUDIT & CERTIFICATION
          </h1>
          <p className="mt-2 text-white/90 text-sm md:text-base">
            Access verified documents, reports & certifications
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* SIDEBAR */}
          <aside className={`md:col-span-3 bg-white/60 backdrop-blur-lg shadow-xl border border-white/40 rounded-2xl p-4 
          transition-all duration-300 ${isSidebarOpen ? "block" : "hidden"} md:block`}>
            {/* <h3 className="text-[#234E70] font-semibold mb-3 text-lg">Categories</h3> */}

            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium 
                  transition-all duration-300 shadow-sm 
                  ${
                    selected === item.id
                      ? "bg-[#234E70] text-white shadow-lg scale-[1.02]"
                      : "bg-white/80 text-gray-700 hover:bg-[#0097B2]/20"
                  }`}
                >
                  <span>{item.name}</span>
                  <FiChevronRight
                    className={`transition-transform ${
                      selected === item.id ? "rotate-90" : ""
                    }`}
                  />
                </button>
              ))}
            </nav>
          </aside>

          {/* CONTENT BOX */}
          <section className="md:col-span-9">
            <div className="bg-white/70 backdrop-blur-xl shadow-2xl border border-white/50 rounded-3xl p-8 animate-fadeIn">

              {/* Title */}
              <h2 className="text-2xl font-bold text-[#234E70] mb-6 border-l-4 border-[#FFAE50] pl-3">
                {navItems.find((n) => n.id === selected)?.name}
              </h2>

              {/* PDF LIST */}
              <div className="grid gap-4">
                {(pdfLinks[selected] || []).map((pdf, index) => (
                  <a
                    key={index}
                    href={pdf.link}
                    target="_blank"
                    className="flex items-center justify-between p-4 bg-white shadow-md hover:shadow-xl 
                    rounded-xl border border-gray-200 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-3">
                      <FiFileText className="text-[#234E70] text-xl" />
                      <span className="font-medium text-gray-800">{pdf.title}</span>
                    </div>
                    <FiChevronRight className="text-gray-500 text-lg" />
                  </a>
                ))}

                {(pdfLinks[selected]?.length === 0 ||
                  !pdfLinks[selected]) && (
                  <p className="text-gray-500 italic">
                    No documents available.
                  </p>
                )}
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
