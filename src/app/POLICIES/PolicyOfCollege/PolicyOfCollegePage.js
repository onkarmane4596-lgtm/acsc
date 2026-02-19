"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  BookOpen,
  Scale,
  Users,
  Globe,
  Leaf,
  Cpu,
  Monitor,
  TrendingUp,
  Download
} from "lucide-react";

/**
 * PolicyOfCollegePage.jsx
 * Redesigned with Corporate Theme (Blue + Teal)
 * - Grid Layout
 * - Hero Section
 * - Icon-based Cards
 */

const policies = [
  { title: "Code of Conduct", href: "/pdf/Policies/Code-of-Conduct.pdf", icon: Scale },
  { title: "Incubation Centre", href: "/pdf/Policies/Incubation-Centre.pdf", icon: TrendingUp },
  { title: "Instructions HEI", href: "/pdf/Policies/Instructions-HEI.pdf", icon: BookOpen },
  { title: "Knowledge Transfer Policy", href: "/pdf/Policies/Knowledge-Transfer-Policy.pdf", icon: Globe },
  { title: "Policy for Maintenance and Utilization of Physical, Academic and Support Service Facilities", href: "/pdf/Policies/Policy-for-Maintenance-and-Utilization-of-Facilities.pdf", icon: Settings },
  { title: "Research Policies on Ethics and Plagiarism", href: "/pdf/Policies/Research-Policies-on-Ethics-and-Plagiarism.pdf", icon: ShieldCheck },
  { title: "Research Policy", href: "/pdf/Policies/Research-Policy.pdf", icon: BookOpen },
  { title: "E-Governance Policy", href: "/pdf/Policies/E-Governance-Policy.pdf", icon: Monitor },
  { title: "Financial Support to Teachers for Attending Conference/Workshop Policy", href: "/pdf/Policies/Financial-Support-to-Teachers.pdf", icon: Users },
  { title: "Green Practice Policy", href: "/pdf/Policies/Green-Practice-Policy.pdf", icon: Leaf },
  { title: "ICT Promotion and Smart Campus Policy", href: "/pdf/Policies/ICT-Promotion-and-Smart-Campus-Policy.pdf", icon: Cpu },
  { title: "Institutional e-Content Development Policy", href: "/pdf/Policies/Institutional-e-Content-Development-Policy.pdf", icon: Monitor },
  { title: "Institutional Sports Policy", href: "/pdf/Policies/Institutional-Sports-Policy.pdf", icon: Trophy },
  { title: "Institutional Support Scheme to the Needy Students Policy", href: "/pdf/Policies/Institutional-Support-Scheme-to-the-Needy-Students-Policy.pdf", icon: Users },
  { title: "Internal Quality Assurance System Policy", href: "/pdf/Policies/Internal-Quality-Assurance-System-Policy.pdf", icon: ShieldCheck },
  { title: "Professional Development Policy", href: "/pdf/Policies/Professional-Development-Policy.pdf", icon: TrendingUp },
  { title: "Women Development Cell Policy", href: "/pdf/Policies/Women-Development-Cell-Policy.pdf", icon: Users },
  { title: "Zero Tolerance Policy", href: "/pdf/Policies/Zero-Tolerance-Policy.pdf", icon: ShieldCheck },
  { title: "Mobilisation and Optimal Utilisation of Fund Policy", href: "/pdf/Policies/Mobilisation-and-Optimal-Utilisation-of-Fund-Policy.pdf", icon: Globe },
];

// Helper icons (if specific ones missing, fallback)
function Settings(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  )
}

function Trophy(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
      <path d="M4 22h16"></path>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
    </svg>
  )
}


export default function PolicyOfCollegePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Topbar />
      <Header />
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-[#234E70] py-16 md:py-10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
          <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          {/* <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20 shadow-xl">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div> */}
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-sm">
            Institutional Policies
          </h1>
          {/* <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Comprehensive guidelines and frameworks governing the academic and administrative operations of our institution.
          </p> */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
            <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.6)]"></div>
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
          </div>
        </div>

        {/* Decorative Abstract Shapes */}
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#0097B2]/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#FFAE50]/10 blur-[100px] rounded-full pointer-events-none"></div>
      </div>

      {/* Breadcrumb Strip */}
      {/* <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-center md:justify-start gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#0097B2] font-medium transition-colors">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#234E70] font-bold">Policies</span>
        </div>
      </div> */}

      {/* Main Content Grid */}
      <main className="flex-grow py-12 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {policies.map((policy, idx) => {
              const Icon = policy.icon || FileText;

              return (
                <div
                  key={idx}
                  className="group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Hover Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0097B2]/0 to-[#0097B2]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#E6F3FF] group-hover:bg-[#234E70] flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-6 h-6 text-[#234E70] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
                        <span className="text-[10px] font-bold text-[#0097B2] bg-[#0097B2]/10 px-2 py-1 rounded-full uppercase tracking-wider border border-[#0097B2]/20">
                          PDF Doc
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-[#234E70] leading-snug mb-3 line-clamp-2 md:line-clamp-3 group-hover:text-[#0097B2] transition-colors">
                      {policy.title}
                    </h3>

                    <div className="flex-grow"></div> {/* Spacer to push button down */}

                    {/* Action Button */}
                    <div className="mt-4 pt-4 border-t border-slate-50">
                      <Link
                        href={policy.href}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 group-hover:text-[#234E70] transition-colors"
                      >
                        <span className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:bg-[#FFAE50] group-hover:border-[#FFAE50] group-hover:text-white transition-all duration-300">
                          <Download className="w-4 h-4" />
                        </span>
                        Download Document
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
