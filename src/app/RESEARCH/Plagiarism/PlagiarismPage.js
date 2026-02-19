"use client";

import {
  ShieldCheck,
  FileSearch,
  Scale,
  Download,
  FileText
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

const documents = [
  {
    title: "Application Form For Plagiarism Check Report",
    href: "/pdf/Plagiarism/Application-Form-For-Plagiarism-Check-Report-1.pdf",
    type: "Form"
  },
  {
    title: "Certificate regarding Originality of Research Work",
    href: "/pdf/Plagiarism/Certificate-regarding-Originality-of-Research-Work-3.pdf",
    type: "Certificate"
  },
  {
    title: "Instructions for Plagiarism check & submission",
    href: "/pdf/Plagiarism/Instructions-for-Plagiarism-check-submission-4.pdf",
    type: "Guidelines"
  },
  {
    title: "Plagiarism Check Report Format",
    href: "/pdf/Plagiarism/Plagiarism-Check-Report-2.pdf",
    type: "Format"
  },
  {
    title: "Subject of PhD Soft Copy Format",
    href: "/pdf/Plagiarism/Subject-of-PhD-soft-copy-5.pdf",
    type: "Format"
  },
  {
    title: "UGC Public Notice on Draft Regulations",
    href: "/pdf/Plagiarism/UGC-Public-Notice-on-Draft-UGC-Regulations-2017-6.pdf",
    type: "Notice"
  },
];

export default function PlagiarismPage() {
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
              Plagiarism Policy
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Ensuring Academic Integrity & Originality in Research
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
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Core Value</p>
                <h3 className="text-xl font-bold text-[#234E70]">Academic Integrity</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <FileSearch size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Policy</p>
                <h3 className="text-xl font-bold text-[#234E70]">Zero Tolerance</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Scale size={28} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Standard</p>
                <h3 className="text-xl font-bold text-[#234E70]">UGC Regulations</h3>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CONTENT AREA */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0097B2]/10 to-transparent rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>

              <h2 className="text-2xl font-bold text-[#234E70] mb-4 flex items-center gap-2">
                <FileText className="text-[#0097B2]" />
                Importance of Originality
              </h2>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p className="mb-4">
                  ACSC Nagthane is committed to maintaining high standards of academic integrity.
                  Plagiarism involves using others' work without appropriate attribution. To uphold the quality
                  of research, the institution strictly enforces anti-plagiarism guidelines prescribed by the UGC.
                </p>
                <p>
                  All research scholars and faculty members are required to subject their research papers,
                  dissertations, and theses to a plagiarism check before submission. The college provides
                  necessary facilities and guidance to ensure compliance.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-bold text-[#234E70] mb-4">Mandatory Documents for Research Submission</h3>
                <div className="grid gap-3">
                  {documents.map((doc, idx) => (
                    <Link
                      key={idx}
                      href={doc.href}
                      target="_blank"
                      className="group flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#0097B2]/50 hover:bg-white hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#234E70] shadow-sm group-hover:scale-110 transition-transform">
                          <FileText size={20} className="text-[#FFAE50]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 group-hover:text-[#0097B2] transition-colors line-clamp-1">
                            {doc.title}
                          </h4>
                          <p className="text-xs text-slate-400 font-medium">
                            Type: {doc.type}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 group-hover:text-[#0097B2] text-sm font-medium">
                        Download
                        <Download size={16} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#234E70] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <ShieldCheck size={20} className="text-[#FFAE50]" />
                Quick Checklist
              </h3>
              <ul className="space-y-4 relative z-10 text-sm text-cyan-50">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Verify original content with plagiarism detection software.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Ensure proper citation of all sources used.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Submit the 'Certificate of Originality' signed by the guide.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Obtain the Plagiarism Check Report from the librarian.</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#FFAE50] to-[#ff9100] rounded-3xl p-1 shadow-lg">
              <div className="bg-white rounded-[20px] p-6 h-full">
                <h4 className="font-bold text-[#234E70] mb-2">Need Assistance?</h4>
                <p className="text-sm text-slate-600 mb-4">
                  Contact the Research Cell or Library for access to plagiarism detection tools.
                </p>
                <Link href="/contact" className="text-sm font-bold text-[#d97706] hover:underline">
                  Contact Us &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
