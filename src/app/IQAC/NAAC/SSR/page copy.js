"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

export default function SSRReportPage() {
  const ssrCycles = [
    {
      cycle: "Current Cycle (Cycle 4)",
      year: "2024",
      status: "Submitted",
      documents: [
        { name: "Complete SSR Report", file: "#" },
        { name: "Extended Profile", file: "#" },
        { name: "Institutional Data", file: "#" },
        { name: "DVV Clarifications", file: "#" }
      ]
    },
    {
      cycle: "Previous Cycle (Cycle 3)",
      year: "2017",
      status: "Completed",
      documents: [
        { name: "Complete SSR Report", file: "#" },
        { name: "Peer Team Report", file: "#" },
        { name: "Final Grade Certificate", file: "#" }
      ]
    }
  ];

  const criteriaDetails = [
    {
      number: "I",
      title: "Curricular Aspects",
      description: "Curriculum design and development, teaching-learning activities",
      color: "bg-blue-500"
    },
    {
      number: "II",
      title: "Teaching-Learning and Evaluation",
      description: "Student enrollment, teaching-learning process, evaluation process",
      color: "bg-green-500"
    },
    {
      number: "III",
      title: "Research, Innovations and Extension",
      description: "Resource mobilization, research publications, extension activities",
      color: "bg-yellow-500"
    },
    {
      number: "IV",
      title: "Infrastructure and Learning Resources",
      description: "Physical facilities, library, IT infrastructure, maintenance",
      color: "bg-purple-500"
    },
    {
      number: "V",
      title: "Student Support and Progression",
      description: "Student mentoring, progression, alumni engagement",
      color: "bg-pink-500"
    },
    {
      number: "VI",
      title: "Governance, Leadership and Management",
      description: "Institutional vision, leadership, governance, financial management",
      color: "bg-indigo-500"
    },
    {
      number: "VII",
      title: "Institutional Values and Best Practices",
      description: "Gender equity, environmental consciousness, best practices",
      color: "bg-red-500"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* ===== Global Header ===== */}
      <Topbar />
      <Header />
      <Navbar />

      {/* ===== Page Title ===== */}
      <section className="relative bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-6 md:py-8 shadow-md">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide mb-2">
            SSR (Self Study Report)
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Comprehensive Self-Assessment Documentation
          </p>
        </div>
      </section>

      {/* ===== Breadcrumb ===== */}
      <div className="bg-gray-100 py-3 px-6 text-sm text-gray-600 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium"
          >
            Home
          </Link>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium">
            IQAC/NAAC
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">SSR Report</span>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Self Study Report (SSR)
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Institutional Self-Assessment Report
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              The Self Study Report (SSR) is a comprehensive document prepared by the institution for NAAC assessment and accreditation. It provides a detailed analysis of the institution&#39;s functioning across seven criteria, demonstrating strengths, identifying areas for improvement, and showcasing quality initiatives.
            </p>
            <p>
              The SSR is prepared through a participatory process involving all stakeholders and serves as a reflective document highlighting the institution&#39;s journey towards excellence in higher education.
            </p>
          </div>
        </div>

        {/* Seven Criteria */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2">
              NAAC Seven Criteria
            </h3>
            <p className="text-xs md:text-sm text-gray-600">
              Assessment framework for quality evaluation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {criteriaDetails.map((criteria, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className={`${criteria.color} px-4 py-3 flex items-center gap-3`}>
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{criteria.number}</span>
                  </div>
                  <h4 className="text-white font-bold text-sm flex-1">
                    Criterion {criteria.number}
                  </h4>
                </div>
                <div className="p-4">
                  <h5 className="text-sm md:text-base font-bold text-[#234E70] mb-2">
                    {criteria.title}
                  </h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {criteria.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SSR Cycles */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2">
              SSR Reports by Cycle
            </h3>
            <p className="text-xs md:text-sm text-gray-600">
              Download SSR documents from different assessment cycles
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ssrCycles.map((cycle, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] px-6 py-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg md:text-xl font-bold text-white">
                      {cycle.cycle}
                    </h4>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30">
                      {cycle.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-200">Year: {cycle.year}</p>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="space-y-3">
                    {cycle.documents.map((doc, docIndex) => (
                      <div
                        key={docIndex}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#0097B2] hover:bg-gray-100 transition-all"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2] flex-shrink-0">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                            </svg>
                          </div>
                          <span className="text-sm font-medium text-[#234E70]">{doc.name}</span>
                        </div>
                        <a
                          href={doc.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#234E70] hover:to-[#0097B2] text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all"
                        >
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                          </svg>
                          Download
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                SSR Preparation Process
              </h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                The SSR is prepared by the IQAC with inputs from all departments and stakeholders. It undergoes rigorous internal review before submission to NAAC. The document is supported by extensive data validation and documentary evidence for all claims made.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}
