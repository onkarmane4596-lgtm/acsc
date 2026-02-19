"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

/* ===== UPDATED: PDFs ADDED ONLY ===== */
const scholarshipYears = [
  {
    title: "Institutional Scholarship 2019-2020",
    status: "Archive in progress",
    notice:
      "Circulars, beneficiary lists, and consolidated expenditure statements for Academic Year 2019-2020 will be published here.",
    pdfs: [
      { label: "Scholarship Circular", url: "/pdfs/2019-20/circular.pdf" },
      { label: "Beneficiary List", url: "/pdfs/2019-20/beneficiary-list.pdf" },
      { label: "Expenditure Statement", url: "/pdfs/2019-20/expenditure.pdf" },
    ],
  },
  {
    title: "Institutional Scholarship 2020-2021",
    status: "Updates scheduled",
    notice:
      "Application guidelines, sanction orders, and utilization certificates for Academic Year 2020-2021 will go live shortly.",
    pdfs: [
      { label: "Scholarship Circular", url: "/pdfs/2020-21/circular.pdf" },
      { label: "Sanction Order", url: "/pdfs/2020-21/sanction-order.pdf" },
      { label: "Utilization Certificate", url: "/pdfs/2020-21/utilization.pdf" },
    ],
  },
  {
    title: "Institutional Scholarship 2021-2022",
    status: "Under review",
    notice:
      "Revised eligibility criteria, policy updates, and downloadable resources for Academic Year 2021-2022 will be accessible soon.",
    pdfs: [
      { label: "Revised Guidelines", url: "/pdfs/2021-22/guidelines.pdf" },
    ],
  },
];

/* ===== UNCHANGED DATA ===== */
const quickHighlights = [
  {
    title: "Merit & Need Based",
    description:
      "Designed to reward academic excellence while supporting students facing financial constraints.",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 112.5-2.5 2.5 2.5 0 01-2.5 2.5z" />
      </svg>
    ),
  },
  {
    title: "Transparent Process",
    description:
      "Every circular, sanctioned list, and report is released simultaneously through the digital portal.",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3H5a2 2 0 00-2 2v12.93A2.07 2.07 0 005.07 20l5.66-2.26 5.66 2.26A2.07 2.07 0 0021 19.93V5a2 2 0 00-2-2zm0 14.93l-5.66-2.26a2.05 2.05 0 00-1.48 0L6 17.93V5h13z" />
      </svg>
    ),
  },
  {
    title: "Inclusive Support",
    description:
      "Special provisions recognize academic achievers, rural students, and students with disabilities.",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12a5 5 0 10-5-5 5 5 0 005 5zm-7 8a7 7 0 0114 0v1H5z" />
      </svg>
    ),
  },
];

const milestones = [
  {
    title: "Policy Review",
    description:
      "Updated scholarship policy document incorporating NEP recommendations.",
    timeline: "December 2024",
  },
  {
    title: "Digital Application",
    description:
      "Launch of online application module with real-time tracking and SMS alerts.",
    timeline: "January 2025",
  },
  {
    title: "Public Dashboard",
    description:
      "Analytics view of scholarship disbursement covering category, programme, and gender data.",
    timeline: "February 2025",
  },
];

export default function InstitutionalScholarshipPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-['Poppins']">
      <Topbar />
      <Header />
      <Navbar />

      {/* ===== Hero, Breadcrumb, Overview, etc. (UNCHANGED) ===== */}
      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#2993a6] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2)_0,_rgba(255,255,255,0)_55%)]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 flex flex-col gap-8 md:flex-row md:items-center">
          <div className="md:w-3/5 space-y-4">
            <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-xs md:text-sm font-semibold uppercase tracking-wide px-4 py-2 rounded-full backdrop-blur">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 01.894.553l1.447 2.894 3.2.466a1 1 0 01.554 1.706l-2.316 2.26.546 3.182a1 1 0 01-1.451 1.054L10 12.347l-2.874 1.508a1 1 0 01-1.451-1.054l.546-3.182-2.316-2.26a1 1 0 01.554-1.706l3.2-.466L9.106 2.553A1 1 0 0110 2z" />
              </svg>
              Institutional Scholarship Portal
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-snug tracking-wide">
              Empowering Students Through Inclusive Institutional Scholarships
            </h1>
            <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-2xl">
              Discover comprehensive support initiatives that recognise merit,
              sustain need-based assistance, and extend equal opportunity to
              every student. All official communications, sanction orders, and
              reports are published here for complete transparency.
            </p>
            <div className="flex flex-wrap items-center gap-2 md:gap-4 pt-2">
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium bg-[#FFAE50]/90 text-[#234E70] px-4 py-2 rounded-full shadow">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-11a1 1 0 011 1v3a1 1 0 01-2 0V8a1 1 0 011-1zm0 6a1 1 0 110 2 1 1 0 010-2z" />
                </svg>
                Backend-managed documents auto-sync on release
              </span>
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium bg-white/15 px-4 py-2 rounded-full border border-white/20">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 3a1 1 0 00-1 1v12a1 1 0 001.447.894L10 14.118l5.553 2.776A1 1 0 0017 16V4a1 1 0 00-1-1H4z" />
                </svg>
                Verified records from IQAC & Finance
              </span>
            </div>
          </div>
          <div className="md:w-2/5 relative">
            <div className="grid grid-cols-2 gap-4 text-[#234E70]">
              <div className="bg-white/95 rounded-2xl shadow-lg p-4 md:p-5 border-t-4 border-[#FFAE50]">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Beneficiaries
                </p>
                <p className="text-2xl md:text-3xl font-bold text-[#234E70] mt-2">
                  1200+
                </p>
                <p className="text-xs md:text-sm text-gray-600 mt-1">
                  Students supported across programmes
                </p>
              </div>
              <div className="bg-white/95 rounded-2xl shadow-lg p-4 md:p-5 border-t-4 border-[#B6862C]">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Funds Disbursed
                </p>
                <p className="text-2xl md:text-3xl font-bold text-[#234E70] mt-2">
                  ₹1.8 Cr
                </p>
                <p className="text-xs md:text-sm text-gray-600 mt-1">
                  Institutional contribution since 2019
                </p>
              </div>
              <div className="bg-white/95 rounded-2xl shadow-lg p-4 md:p-5 border-t-4 border-[#0097B2] col-span-2">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Application Window
                </p>
                <p className="text-lg md:text-xl font-semibold text-[#234E70] mt-2">
                  Opens every August · Results by October
                </p>
                <p className="text-xs md:text-sm text-gray-600 mt-2">
                  Selections are coordinated by the Institutional Scholarship
                  Committee, IQAC, and Finance Office.
                </p>
              </div>
            </div>
          </div>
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
            Examination
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">
            Institutional Scholarship
          </span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10">
        {/* Overview */}
        <div className="bg-gradient-to-br from-[#F8FCDB] via:white to-[#FFFBC4] rounded-3xl shadow-lg border border-[#B6862C]/30 p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 lg:gap-12">
            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70] tracking-wide">
                About the Institutional Scholarship Programme
              </h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                The Institutional Scholarship Programme is our flagship
                initiative to ensure that financial limitations never impede
                learning. Each academic year, the committee publishes circulars,
                eligibility criteria, beneficiary lists, and disbursement
                reports through a single transparent portal. The information
                below highlights what applicants can expect and how stakeholders
                stay informed.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {quickHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="group bg-white rounded-2xl border border-[#0097B2]/20 hover:border-[#B9965B] shadow-sm hover:shadow-md transition-all p-5 flex flex-col gap-3"
                  >
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0097B2]/10 text-[#0097B2] border border-[#0097B2]/20">
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-[#234E70]">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-600 leading-relaxed mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#B6862C]/40 shadow-md p-6 space-y-4">
              <h3 className="text-sm md:text-base font-semibold text-[#234E70] flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-[#B9965B]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v11a1 1 0 01-1.447.894L12 14.118l-6.553 2.776A1 1 0 014 16V5z" />
                </svg>
                Governance & Support
              </h3>
              <ul className="space-y-3 text-xs md:text-sm text-gray-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#0097B2]"></span>
                  Monitored by the Institutional Scholarship Committee with IQAC
                  oversight.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#FFAE50]"></span>
                  Validation of records by the Finance Office before public
                  release.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#B9965B]"></span>
                  Dedicated helpdesk for applicants requiring assistance with
                  documentation.
                </li>
              </ul>
              <div className="rounded-2xl bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white p-5">
                <p className="text-xs uppercase tracking-wide text-white/70">
                  Need Guidance?
                </p>
                <p className="text-sm md:text-base font-semibold mt-1">
                  Reach out to scholarships@acsc.edu
                </p>
                <p className="text-xs md:text-sm text-white/80 mt-2">
                  Support available 10:00 AM – 5:00 PM on working days.
                </p>
              </div>
            </div>
          </div>
        </div>


        {/* ===== Scholarship Year Sections (UPDATED BUTTON ONLY) ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {scholarshipYears.map((year) => (
          <article
            key={year.title}
            className="group bg-white rounded-3xl shadow-md border border-[#B6862C]/30 hover:border-[#B9965B] hover:shadow-lg transition-all flex flex-col"
          >
            <div className="p-6 md:p-7 flex flex-col gap-5 flex-1">
              <h3 className="text-lg md:text-xl font-semibold text-[#234E70]">
                {year.title}
              </h3>
              <p className="text-sm text-gray-600">{year.notice}</p>
            </div>

            <div className="px-6 md:px-7 pb-6">
              {year.pdfs && year.pdfs.length > 0 ? (
                <div className="space-y-2">
                  {year.pdfs.map((pdf) => (
                    <a
                      key={pdf.label}
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm md:text-base font-semibold text-white bg-gradient-to-r from-[#0097B2] via-[#2993a6] to-[#234E70]"
                    >
                      {pdf.label}
                    </a>
                  ))}
                </div>
              ) : (
                <button
                  disabled
                  className="w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-gray-400 cursor-not-allowed"
                >
                  View Documents
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

        {/* Scholarship Year Sections */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70] tracking-wide">
                Academic Year Archives
              </h2>
              <p className="text-sm md:text-base text-gray-600 mt-2">
                Each card below will automatically populate with circulars,
                sanctioned lists, and reports as soon as the backend pushes the
                data live.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs md:text-sm font-medium text-[#234E70] bg-[#FFAE50]/30 border border-[#FFAE50]/60 rounded-full px-4 py-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.75 2a.75.75 0 00-1.5 0v.268A6.5 6.5 0 003.268 9H3a.75.75 0 000 1.5h.268A6.5 6.5 0 009 16.732V17a.75.75 0 001.5 0v-.268A6.5 6.5 0 0016.732 10H17a.75.75 0 000-1.5h-.268A6.5 6.5 0 0010.75 2.268V2z" />
              </svg>
              Auto-synced once documents are approved
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {scholarshipYears.map((year) => (
              <article
                key={year.title}
                className="group bg-white rounded-3xl shadow-md border border-[#B6862C]/30 hover:border-[#B9965B] hover:shadow-lg transition-all flex flex-col"
              >
                <div className="p-6 md:p-7 flex flex-col gap-5 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-semibold text-[#234E70] leading-snug">
                        {year.title}
                      </h3>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#2993a6] bg-[#0097B2]/10 border border-[#0097B2]/30 rounded-full px-3 py-1">
                        <span className="w-2 h-2 rounded-full bg-[#FFAE50]"></span>
                        {year.status}
                      </span>
                    </div>
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#234E70]/10 text-[#234E70] flex items-center justify-center border border-[#234E70]/20">
                      <svg
                        className="w-6 h-6 md:w-7 md:h-7"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 3a2 2 0 00-2 2v14l4-2 4 2 4-2 4 2V5a2 2 0 00-2-2H5zm0 2h14v11.764l-2-.999-2 .999-4-2-4 2-2-.999V5zm3 2v2h8V7H8zm0 4v2h6v-2H8z" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {year.notice}
                  </p>
                </div>
                <div className="px-6 md:px-7 pb-6">
                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm md:text-base font-semibold text:white bg-gradient-to-r from-[#0097B2] via-[#2993a6] to-[#234E70] shadow-sm cursor-not-allowed opacity-80"
                    disabled
                    aria-disabled="true"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-8.586a2 2 0 00-.586-1.414l-3.414-3.414A2 2 0 0012.586 2H4zm6 4a1 1 0 011 1v3h1.5a.5.5 0 01.4.8l-2.5 3a.5.5 0 01-.8 0l-2.5-3a.5.5 0 01.4-.8H9V7a1 1 0 011-1z" />
                    </svg>
                    View Documents
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Upcoming Milestones */}
        <div className="bg-white rounded-3xl shadow-xl border border-[#0097B2]/20 overflow-hidden">
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white px-6 md:px-10 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-lg md:text-2xl font-bold tracking-wide">
                Upcoming Enhancements
              </h2>
              <p className="text-sm md:text-base text-white/80 mt-1">
                Modernising the scholarship experience with new digital tools
                and reporting dashboards.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wide bg-white/15 border border-white/20 px-4 py-2 rounded-full">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M6 2a1 1 0 011 1v1h6V3a1 1 0 112 0v1h1a2 2 0 012 2v4h-2a3 3 0 00-3 3v2H5a3 3 0 01-3-3V6a2 2 0 012-2h1V3a1 1 0 011-1z" />
                <path d="M16 12a1 1 0 011-1h2v5a2 2 0 01-2 2h-5v-2a1 1 0 011-1h3v-3z" />
              </svg>
              Roll-out Q1 2025
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0097B2]/15">
            {milestones.map((milestone) => (
              <div
                key={milestone.title}
                className="p-6 md:p-8 space-y-4"
              >
                <h3 className="text-base md:text-lg font-semibold text-[#234E70] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFAE50]"></span>
                  {milestone.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {milestone.description}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#2993a6] bg-[#0097B2]/10 border border-[#0097B2]/30 inline-flex px-3 py-1 rounded-full">
                  {milestone.timeline}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Assistance */}
        <div className="bg-gradient-to-r from-[#FFFBC4] via:white to-[#F8FCDB] border border-[#B6862C]/40 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:items-center">
          <div className="md:w-2/3 space-y-4">
            <h2 className="text-lg md:text-2xl font-bold text-[#234E70]">
              Need Immediate Assistance?
            </h2>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Our scholarship helpdesk assists with application submission,
              document verification, and status enquiries. Students, parents,
              and staff can follow up using the contact details provided. We
              ensure responses within two working days.
            </p>
            <div className="flex flex-wrap gap-3 text-xs md:text-sm font-medium text-[#234E70]">
              <span className="inline-flex items-center gap-2 bg-white border border-[#0097B2]/30 rounded-full px-4 py-2">
                <svg
                  className="w-4 h-4 text-[#0097B2]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v12a1 1 0 01-1.447.894L10 14l-6.553 3.472A1 1 0 012 17V5z" />
                </svg>
                scholarship-helpdesk@acsc.edu
              </span>
              <span className="inline-flex items-center gap-2 bg-white border border-[#FFAE50]/40 rounded-full px-4 py-2">
                <svg
                  className="w-4 h-4 text-[#FFAE50]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498A1 1 0 0118 14.72V18a1 1 0 01-1 1h-1C7.82 19 1 12.18 1 4V3a1 1 0 011-1z" />
                </svg>
                +91 020 5555 1234
              </span>
              <span className="inline-flex items-center gap-2 bg-white border border-[#B9965B]/40 rounded-full px-4 py-2">
                <svg
                  className="w-4 h-4 text-[#B9965B]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 3a1 1 0 011-1h12a1 1 0 011 1v14.035a.5.5 0 01-.743.437L10 14l-6.257 3.472A.5.5 0 013 17.035V3z" />
                </svg>
                Ground Floor, Student Facilitation Centre
              </span>
            </div>
          </div>
          <div className="md:w-1/3 bg-white border border-[#0097B2]/20 rounded-3xl shadow-lg p-6 space-y-4 text-[#234E70]">
            <h3 className="text-base md:text-lg font-semibold">
              Document Checklist (Preview)
            </h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-[#0097B2]"></span>
                Latest fee receipt and bonafide certificate.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-[#FFAE50]"></span>
                Academic performance records for the previous year.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-[#B9965B]"></span>
                Income certificate or supporting financial documents.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-[#234E70]"></span>
                Proof of special category (if applicable).
              </li>
            </ul>
            <p className="text-xs text-gray-500">
              A downloadable checklist will be available alongside the
              application form once the backend release is complete.
            </p>
          </div>
        </div>
      </section>

      

      <Footer />
    </div>
  );
}
