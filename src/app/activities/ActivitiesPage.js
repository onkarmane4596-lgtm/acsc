"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Briefcase,
  Music,
  Trophy,
  Users,
  Video,
  Share2,
  Star,
  ChevronRight,
  Download,
  FileText
} from "lucide-react";

/**
 * ActivitiesPage.jsx
 * Redesigned to match Facilities / Courses / Department View Structure
 * - Sticky Sidebar
 * - Corporate Hero
 * - Consolidated Activity Data
 */

const activitiesData = {
  academics: {
    title: "Academics",
    icon: BookOpen,
    description: "Academic activities and enrichment programs designed to foster intellectual growth.",
    items: [
      {
        title: "Interviews of Successful Agripreneurs by Commerce Students",
        desc: "Explore insightful interviews conducted by Commerce students with successful agripreneurs, showcasing their entrepreneurial journey and achievements in the agricultural sector.",
        pdfUrl: "/pdf/Activities/Interviews-of-Successful-Agropreneurs.pdf",
        docUrl: null
      }
    ]
  },
  placement: {
    title: "Placement",
    icon: Briefcase,
    description: "Training and placement initiatives to connect students with career opportunities.",
    items: [
      {
        title: "Placement Information",
        desc: "Access comprehensive placement information, training programs, and career opportunities available for students. Learn about our placement initiatives, industry partnerships, and success stories of our alumni.",
        pdfUrl: null, // Placeholder as per previous data
        docUrl: null
      }
    ]
  },
  cultural: {
    title: "Cultural",
    icon: Music,
    description: "Vibrant cultural events and student clubs promoting artistic expression.",
    link: {
      title: "Cultural Activities Blog",
      url: "https://artscsnagthanecultural.blogspot.com/p/blog-page_91.html",
      desc: "Discover our cultural activities, events, and student clubs through our blog. Stay updated with the latest cultural programs and initiatives happening at the college."
    }
  },
  sports: {
    title: "Sports",
    icon: Trophy,
    description: "Sports activities and achievements fostering physical fitness and teamwork.",
    gymkhana: "The Gymkhana Committee oversees all sports activities, physical education programs, and athletic events at the college. It promotes physical fitness, sportsmanship, and competitive excellence among students.",
    link: {
      title: "Sports & Gymkhana Blog",
      url: "https://accnagthanegymkhana.blogspot.com/",
      desc: "Stay updated with the latest sports activities, achievements, events, and news from our Gymkhana. Explore photos, videos, committee information, and much more on our sports blog."
    }
  },
  nss: {
    title: "NSS",
    icon: Users,
    description: "National Service Scheme (NSS) activities aimed at community service and social welfare.",
    items: [
      { title: "HB Check Up & Blood Donation", pdfUrl: "/pdf/Activities/HB-Check-Up-Blood-Donation.pdf" },
      { title: "Cemetery Cleanliness", pdfUrl: "/pdf/Activities/Cemetery-Cleanliness.pdf" },
      { title: "Online Financial Fraud Prevention Awareness Campaign", pdfUrl: "/pdf/Activities/Online-Financial-Fraud-Prevention-Awareness-Campaign.pdf" },
      { title: "NSS Contribution at District Level", pdfUrl: "/pdf/Activities/NSS-Contribution-at-District-Level.pdf" },
      { title: "NSS PO Contribution", pdfUrl: "/pdf/Activities/NSS-PO-Contribution.pdf" },
      { title: "NSS Activities", pdfUrl: "/pdf/Activities/NSS-Activities.pdf" },
      { title: "NSS Prerarna Camp", pdfUrl: "/pdf/Activities/NSS-Prerarna-Camp.pdf" },
    ]
  },
  "interviews-indian-soldiers": {
    title: "Interviews of Indian Soldiers",
    icon: Video,
    description: "Inspiring interviews with Indian soldiers and defense personnel.",
    items: [
      {
        title: "Interviews of Indian Soldiers",
        desc: "Explore inspiring and motivational interviews with brave Indian soldiers and defense personnel, showcasing their courage, dedication, and service to the nation.",
        pdfUrl: "/pdf/Activities/Interviews-of-Soldiers_compressed.pdf",
        docUrl: null
      }
    ]
  },
  "lead-college-scheme": {
    title: "Lead College Scheme",
    icon: Share2,
    description: "Collaborative initiatives and programs under the Lead College Scheme.",
    items: [
      {
        title: "Lead College Activities",
        desc: "Explore the comprehensive documentation of Lead College Activities, including initiatives, programs, and collaborative efforts undertaken as part of the Lead College Scheme.",
        pdfUrl: "/pdf/Activities/7.-Activity-Lead-College-2015-to-2021.pdf",
        docUrl: null
      }
    ]
  },
  "institutional-best-practices": {
    title: "Institutional Best Practices",
    icon: Star,
    description: "Documented best practices reflecting our commitment to excellence.",
    items: [
      {
        title: "Institutional Best Practices",
        desc: "Discover the documented best practices, innovative approaches, and quality initiatives implemented at our institution.",
        pdfUrl: "/pdf/Activities/Institutional-Best-Practices.pdf",
        docUrl: null
      }
    ]
  },
};

export default function ActivitiesPage() {
  const [activeTab, setActiveTab] = useState("academics");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = activitiesData[activeTab];
  const Icon = CurrentData.icon;

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Topbar />
      <Header />
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-[#234E70] py-12 md:py-10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
          <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-sm">
            Activities
          </h1>
          {/* <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Engaging programs and initiatives that shape holistic development and community contribution.
          </p> */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
            <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.6)]"></div>
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
          </div>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* SIDEBAR */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-2 sticky top-24 overflow-hidden">
            <div className="p-4 bg-[#F1F5F9] rounded-xl mb-2">
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Activity Categories</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(activitiesData).map((key) => {
                const item = activitiesData[key];
                const isActive = activeTab === key;
                const ItemIcon = item.icon;

                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold text-left
                          ${isActive
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-md relative overflow-hidden"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                        `}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    )}
                    <ItemIcon className={`w-5 h-5 ${isActive ? "text-[#FFAE50]" : "text-slate-400 group-hover:text-[#0097B2]"}`} />
                    <span className="flex-grow">{item.title}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-white/70" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl shadow-xl min-h-[500px] border border-slate-100 overflow-hidden relative">

            {/* Header Banner */}
            <div className="bg-[#F8FAFC] border-b border-slate-100 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Icon className="w-64 h-64 text-[#234E70]" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3FF] text-[#0097B2] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0097B2]/20">
                  <Icon className="w-3 h-3" />
                  Extension Activities
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8 space-y-8">

              {/* Gymkhana Special Section */}
              {CurrentData.gymkhana && (
                <div className="bg-[#F0F9FF] border border-[#E0F2FE] rounded-xl p-6">
                  <h3 className="text-[#234E70] font-bold mb-2 flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-[#0097B2]" />
                    Gymkhana Overview
                  </h3>
                  <p className="text-slate-600">{CurrentData.gymkhana}</p>
                </div>
              )}

              {/* Blog Links (Cultural / Sports) */}
              {CurrentData.link && (
                <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">{CurrentData.link.title}</h3>
                    <p className="text-blue-100 mb-6 max-w-2xl">{CurrentData.link.desc}</p>
                    <a
                      href={CurrentData.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFAE50] text-[#234E70] font-bold rounded-lg shadow-md hover:bg-white hover:text-[#0097B2] transition-all"
                    >
                      Visit Blog <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                    <Icon className="w-64 h-64" />
                  </div>
                </div>
              )}

              {/* Standard List Items (PDFs / Docs) */}
              {CurrentData.items && (
                <div className="grid gap-4">
                  {CurrentData.items.map((item, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow group flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h4 className="text-[#234E70] font-bold text-lg mb-1 group-hover:text-[#0097B2] transition-colors">
                          {item.title}
                        </h4>
                        {item.desc && <p className="text-slate-500 text-sm max-w-xl">{item.desc}</p>}
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {item.pdfUrl ? (
                          <a
                            href={item.pdfUrl}
                            target="_blank"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#F1F5F9] text-[#234E70] text-sm font-bold rounded-lg hover:bg-[#234E70] hover:text-white transition-colors"
                          >
                            <FileText className="w-4 h-4" />
                            View PDF
                          </a>
                        ) : item.docUrl ? (
                          <a
                            href={item.docUrl}
                            target="_blank"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#F1F5F9] text-[#234E70] text-sm font-bold rounded-lg hover:bg-[#234E70] hover:text-white transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            Download
                          </a>
                        ) : !CurrentData.link && ( // Show "Coming Soon" only if not a link-type section
                          <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-400 text-sm font-bold rounded-lg cursor-not-allowed">
                            Coming Soon
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Bottom Decorative Bar */}
            <div className="h-2 bg-gradient-to-r from-[#234E70] to-[#0097B2]"></div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
