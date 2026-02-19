"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

export default function AQARPage() {
  // Sample AQAR data
  const aqarReports = [
    { year: "2023-24", status: "Published", file: "#", date: "May 2024" },
    { year: "2022-23", status: "Published", file: "#", date: "June 2023" },
    { year: "2021-22", status: "Published", file: "#", date: "July 2022" },
    { year: "2020-21", status: "Published", file: "#", date: "August 2021" },
    { year: "2019-20", status: "Published", file: "#", date: "September 2020" },
    { year: "2018-19", status: "Published", file: "#", date: "October 2019" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* ===== Global Header ===== */}
      <Topbar />
      <Header />
      <Navbar />

      {/* ===== Page Title Section ===== */}
      <section className="relative bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-6 md:py-8 shadow-md">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide mb-2">
            Annual Quality Assurance Report (AQAR)
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Yearly Quality Enhancement Documentation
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
          <span className="text-[#234E70] font-semibold">AQAR</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                About AQAR
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Annual Quality Reporting
              </p>
            </div>
          </div>
          <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              The Annual Quality Assurance Report (AQAR) is a comprehensive
              self-evaluation report submitted by the institution to NAAC every
              year. It documents all quality-related activities undertaken during
              the academic year and serves as a tool for planning and initiating
              quality enhancement measures.
            </p>
            <p>
              The AQAR covers key aspects including curriculum enrichment,
              teaching-learning processes, research initiatives, infrastructure
              development, student support services, and institutional governance.
            </p>
          </div>
        </div>

        {/* AQAR Reports Grid */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#234E70] mb-2">
              Year-wise AQAR Reports
            </h3>
            <p className="text-xs md:text-sm text-gray-600">
              Download annual quality assurance reports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {aqarReports.map((report, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <h3 className="text-base md:text-lg font-bold text-white">
                        AQAR {report.year}
                      </h3>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                      {report.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4 text-xs text-gray-600">
                    <svg className="w-4 h-4 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Submitted: {report.date}</span>
                  </div>

                  <a
                    href={report.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#234E70] hover:to-[#0097B2] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Download AQAR
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-lg border-t-4 border-[#0097B2]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#0097B2]/10 rounded-lg flex items-center justify-center text-[#0097B2]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#234E70]">
                Key Components
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] mt-1">•</span>
                <span>Institutional data on academic performance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] mt-1">•</span>
                <span>Quality initiatives and best practices</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] mt-1">•</span>
                <span>Infrastructure and learning resources</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] mt-1">•</span>
                <span>Student support and progression</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg border-t-4 border-[#B6862C]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#B6862C]/10 rounded-lg flex items-center justify-center text-[#B6862C]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#234E70]">
                Purpose
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#B6862C] mt-1">•</span>
                <span>Monitor quality enhancement activities</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#B6862C] mt-1">•</span>
                <span>Document institutional progress</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#B6862C] mt-1">•</span>
                <span>Identify areas for improvement</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#B6862C] mt-1">•</span>
                <span>Ensure accountability and transparency</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                AQAR Submission
              </h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                AQAR reports are prepared annually by the IQAC and submitted to
                NAAC. These reports provide a comprehensive view of the
                institution&#39;s quality enhancement initiatives and achievements
                throughout the academic year.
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
