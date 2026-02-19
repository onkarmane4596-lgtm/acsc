"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
  Award,
  TrendingUp,
  CheckCircle,
  FileText,
  Banknote,
  BookOpen,
  PieChart
} from "lucide-react";

// 🔗 इथे तुझा actual PDF link द्या
const projectPDF =
  "/pdf/Minor-Research-Project-DR.-ASHOK-ABA-KARANDE.pdf";

const researchProjects = [
  {
    srNo: 1,
    nature: "Minor Research Project",
    subject: "English",
    faculty: "Prin. Dr. Ashok Karanade",
    duration: "2013 - 2015",
    title:
      "Fluency in English Oral Communication among the Final Year Under-graduate Students in Rural Colleges in Satara District",
    agency: "UGC",
    sanctioned: "125000",
    received: "125000",
  },
  {
    srNo: 2,
    nature: "Minor Research Project",
    subject: "Hindi",
    faculty: "Mr. V. S. Naik",
    duration: "2013 - 2015",
    title: "21 vi sadi ke lekhikaonki atmakathomein nari chetna",
    agency: "UGC",
    sanctioned: "80000",
    received: "80000",
  },
  {
    srNo: 3,
    nature: "Minor Research Project",
    subject: "Sociology",
    faculty: "Dr. Mrs. S. K. Mane",
    duration: "2014 - 2016",
    title: "Save the Unborn Baby-girl: Campaign in Satara Taluka",
    agency: "UGC",
    sanctioned: "216500",
    received: "216500",
  },
  {
    srNo: 4,
    nature: "Minor Research Project",
    subject: "Marathi",
    faculty: "Mr. A. M. Valavi",
    duration: "2013 - 2015",
    title:
      "Tribal (Lole) Holi Songs in Nandurbar District: A Critical Study",
    agency: "UGC",
    sanctioned: "65000",
    received: "65000",
  },
  {
    srNo: 5,
    nature: "Minor Research Project",
    subject: "Political Science",
    faculty: "Dr. V. B. Shinde",
    duration: "2014 - 2016",
    title:
      "The Impact of Mahatma Gandhi Tanta Mukti Gaon Abhiyan of Maharashtra State on Grampanchayat",
    agency: "UGC",
    sanctioned: "175000",
    received: "175000",
  },
  {
    srNo: 6,
    nature: "Minor Research Project",
    subject: "English",
    faculty: "Dr. J. A. Mhetre",
    duration: "2014 - 2016",
    title: "The Portrayal of Mother in Indian English Fiction",
    agency: "UGC",
    sanctioned: "245000",
    received: "245000",
  },
  {
    srNo: 7,
    nature: "Minor Research Project",
    subject: "History",
    faculty: "Dr. A. D. Jadhav",
    duration: "2015 - 2017",
    title: "Madhavrao Jadhav: A Historical Study",
    agency: "UGC",
    sanctioned: "130000",
    received: "130000",
  },
  {
    srNo: 8,
    nature: "Minor Research Project",
    subject: "Economics (Research Initiation Scheme)",
    faculty: "Dr. K. S. Patil",
    duration: "2018 - 2020",
    title: "Occupational Structure of Katkari Tribes in Satara District",
    agency: "University",
    sanctioned: "50000",
    received: "50000",
  },
  {
    srNo: 9,
    nature: "Minor Research Project",
    subject: "English (Research Initiation Scheme)",
    faculty: "Dr. S. S. Patil",
    duration: "2019 - 2021",
    title:
      "Impact of Socio-Cultural background on English Learning at undergraduate level with special reference to Panchgani",
    agency: "University",
    sanctioned: "50000",
    received: "50000",
  },
];

export default function ResearchProjectsPage() {
  const totalSanctioned = researchProjects.reduce(
    (sum, project) => sum + Number(project.sanctioned.replace(/,/g, "")),
    0
  );
  const totalReceived = researchProjects.reduce(
    (sum, project) => sum + Number(project.received.replace(/,/g, "")),
    0
  );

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
              Research Projects
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Showcasing Impactful Minor Research Projects by ACSC Faculty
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
                <BookOpen size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Projects</p>
                <h3 className="text-3xl font-bold text-[#234E70]">9</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Banknote size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Received</p>
                <h3 className="text-3xl font-bold text-[#234E70]">₹{(totalReceived / 100000).toFixed(2)} Lakh</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Award size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Funding Agencies</p>
                <h3 className="text-xl font-bold text-[#234E70]">UGC, University</h3>
              </div>
            </div>
          </div>
        </div>



        {/* ===== Main Content Section ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-10">
          {/* Overview Card */}
          <div className="bg-gradient-to-br from-[#F8FCDB] via-white to-[#FFFBC4] rounded-3xl shadow-lg border border-[#B6862C]/30 p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-12 items-start">
              <div className="space-y-5">
                <h2 className="text-xl md:text-2xl font-bold text-[#234E70] tracking-wide">
                  Driving Evidence-Based Local Solutions
                </h2>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  Our faculty-led minor research projects address pressing
                  regional concerns—from linguistic preservation and women
                  empowerment to tribal livelihoods and political participation.
                  With support from the UGC and Shivaji University, Satara, these
                  studies translate classroom scholarship into measurable
                  community impact.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Community Focus",
                      description:
                        "Projects centred on rural education, tribal culture, gender equity, and public governance.",
                      accent: "#0097B2",
                    },
                    {
                      title: "Interdisciplinary Reach",
                      description:
                        "English, Hindi, Marathi, Sociology, History, Political Science, and Economics departments collaborate.",
                      accent: "#FFAE50",
                    },
                    {
                      title: "Transparent Reporting",
                      description:
                        "Funding disbursement and deliverables are audited and shared with stakeholders annually.",
                      accent: "#B9965B",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-2xl border border-[#0097B2]/15 shadow-sm hover:shadow-md transition-all p-5 flex flex-col gap-3"
                      style={{
                        borderTopWidth: "4px",
                        borderTopColor: item.accent,
                      }}
                    >
                      <h3 className="text-sm md:text-base font-semibold text-[#234E70]">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-[#0097B2]/20 shadow-md p-6 space-y-4">
                <h3 className="text-sm md:text-base font-semibold text-[#234E70] flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-[#0097B2]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 2a1 1 0 01.894.553L12.618 6H17a1 1 0 010 2h-2.382l.724 1.447a1 1 0 01-1.788.894L12 9.118 9.882 11.34a1 1 0 01-1.788-.894L8.618 8H6a1 1 0 010-2h3.382l1.724-3.447A1 1 0 0110 2z" />
                  </svg>
                  Funding Snapshot
                </h3>
                <div className="rounded-2xl bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white p-5 space-y-3">
                  <p className="text-xs uppercase tracking-wide text-white/70">
                    Total Sanctioned Amount
                  </p>
                  <p className="text-2xl md:text-3xl font-bold">
                    ₹{totalSanctioned.toLocaleString()}
                  </p>
                  <p className="text-xs md:text-sm text-white/80">
                    Every rupee has been fully received and deployed towards
                    research execution.
                  </p>
                </div>
                <ul className="space-y-3 text-xs md:text-sm text-gray-600 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#0097B2]"></span>
                    Grant utilisation statements verified by Institutional
                    Research Committee.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#FFAE50]"></span>
                    Dissemination through seminars, policy briefs, and student
                    mentoring sessions.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full bg-[#B9965B]"></span>
                    Backend portal will surface project files, reports, and
                    deliverables as soon as uploaded.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Research Projects Table */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-[#234E70] tracking-wide">
                  Minor Research Projects (UGC & University Sanctioned)
                </h2>
                <p className="text-sm md:text-base text-gray-600 mt-2 max-w-3xl">
                  The table below digitises the historical record shared by the
                  Research Monitoring Cell. It will continue to evolve with new
                  grants, updated outcomes, and backend-sourced documents for each
                  faculty-led initiative.
                </p>
              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-[#B6862C]/30">
              {/* Table for medium and larger screens */}
              <div className="hidden md:block">
                <table className="w-full text-sm lg:text-base text-gray-700">
                  <thead className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white text-xs lg:text-sm uppercase tracking-wide">
                    <tr>
                      {[
                        "Sr. No",
                        "Nature of Project",
                        "Subject",
                        "Faculty",
                        "Duration",
                        "Title of the Project",
                        "Funding Agency",
                        "Total Sanctioned (₹)",
                        "Received (₹)",
                      ].map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="px-3 py-3 lg:px-5 lg:py-4 text-left font-semibold align-bottom"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {researchProjects.map((project, index) => (
                      <tr
                        key={project.srNo}
                        className={`text-xs lg:text-sm transition-colors ${index % 2 === 0 ? "bg-[#F8FCDB]/60" : "bg-white"
                          } hover:bg-[#FFFBC4]/70`}
                      >
                        <td className="px-3 py-4 lg:px-5 lg:py-5 font-semibold text-[#234E70] align-top">
                          {project.srNo}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top text-gray-700">
                          {project.nature}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top text-[#2993a6] font-medium">
                          {project.subject}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top font-medium text-[#234E70]">
                          {project.faculty}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top whitespace-nowrap text-gray-700">
                          {project.duration}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top text-gray-600 leading-relaxed">
                          {project.title}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top whitespace-nowrap text-gray-700">
                          {project.agency}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top font-semibold text-[#234E70]">
                          {Number(project.sanctioned).toLocaleString()}
                        </td>
                        <td className="px-3 py-4 lg:px-5 lg:py-5 align-top font-semibold text-[#234E70]">
                          {Number(project.received).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-[#234E70] text-white text-xs lg:text-sm uppercase tracking-wide">
                    <tr>
                      <td
                        colSpan={7}
                        className="px-3 py-3 lg:px-5 lg:py-4 text-right font-semibold"
                      >
                        Total
                      </td>
                      <td className="px-3 py-3 lg:px-5 lg:py-4 font-bold">
                        ₹{totalSanctioned.toLocaleString()}
                      </td>
                      <td className="px-3 py-3 lg:px-5 lg:py-4 font-bold">
                        ₹{totalReceived.toLocaleString()}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Card layout for small screens */}
              <div className="md:hidden divide-y divide-[#0097B2]/15">
                {researchProjects.map((project) => (
                  <div key={project.srNo} className="p-4 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#234E70] uppercase tracking-wide">
                        Sr. No {project.srNo}
                      </span>
                      <span className="text-xs font-semibold text-[#2993a6]">
                        {project.subject}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#234E70]">
                      {project.faculty}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {project.nature}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {project.duration}
                    </p>
                    <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                      {project.title}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-[#F8FCDB] border border-[#B6862C]/40 rounded-xl px-3 py-2">
                        <p className="text-[10px] uppercase tracking-wide text-[#234E70]/70">
                          Sanctioned
                        </p>
                        <p className="text-sm font-semibold text-[#234E70]">
                          ₹{Number(project.sanctioned).toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-[#FFFBC4] border border-[#B6862C]/40 rounded-xl px-3 py-2">
                        <p className="text-[10px] uppercase tracking-wide text-[#234E70]/70">
                          Received
                        </p>
                        <p className="text-sm font-semibold text-[#234E70]">
                          ₹{Number(project.received).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-gray-500 flex items-center gap-1">
                      <svg
                        className="w-3 h-3 text-[#0097B2]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v12a1 1 0 01-1.447.894L10 14.118l-6.553 2.776A1 1 0 012 17V5z" />
                      </svg>
                      {project.agency}
                    </p>
                  </div>
                ))}
                <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white px-4 py-4">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                    <span>Total Sanctioned</span>
                    <span>₹{totalSanctioned.toLocaleString()}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                    <span>Total Received</span>
                    <span>₹{totalReceived.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Documentation Placeholder with PDF button under line */}
          <div className="bg-gradient-to-r from-[#FFFBC4] via-white to-[#F8FCDB] border border-[#B6862C]/40 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:items-center">
            <div className="md:w-2/3 space-y-4">
              <h2 className="text-lg md:text-2xl font-bold text-[#234E70]">
                Highlighted Deliverable: Minor Research Project – Dr. Ashok Aba
                Karande
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                The flagship project on enhancing English oral communication
                skills among rural undergraduate students is currently being
                digitised. As soon as the backend upload is complete, visitors
                will be able to access the full project report, pedagogical
                toolkit, and outreach media straight from this section.
              </p>

            </div>
            <div className="md:w-1/3 bg-white border border-[#0097B2]/20 rounded-3xl shadow-lg p-6 space-y-4 text-center">
              <svg
                className="w-12 h-12 mx-auto text-[#0097B2]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4 3a2 2 0 00-2 2v14a2 2 0 002 2h16a2 2 0 002-2V9.414a2 2 0 00-.586-1.414l-6.414-6.414A2 2 0 0013.586 1H4zm0 2h8v5a1 1 0 001 1h5v9H4V5zm11 0.414L18.586 9H15V5.414z" />
              </svg>
              <p className="text-sm md:text-base font-semibold text-[#234E70]">
                Digital report, annexures, and dissemination media will surface
                here.
              </p>

              {/* PDF link directly under the text */}
              <Link
                href={projectPDF}
                target="_blank"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0097B2] via-[#2993a6] to-[#234E70] shadow-sm hover:opacity-90 transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V5a1 1 0 00-1-1h-5l-2-2H4z" />
                </svg>
                View Documentation (PDF)
              </Link>
            </div>
          </div>

          {/* ===== PROJECT PDF REPORT CARD (overall PDF) ===== */}

        </section>

      </main>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}
