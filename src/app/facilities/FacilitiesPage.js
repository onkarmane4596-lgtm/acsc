"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Library,
  Dumbbell,
  Users,
  GraduationCap,
  MoreHorizontal,
  ChevronRight,
  MapPin,
  Wifi,
  Coffee,
  Monitor,
  Printer,
  Zap,
  BookOpen,
  Trophy,
  Activity,
  Heart
} from "lucide-react";
import Image from "next/image";

/**
 * FacilitiesPage.jsx
 * Redesigned to match Department View Structure
 * - Sticky Sidebar
 * - Corporate Hero
 * - Detailed Content Sections
 */

const facilitiesData = {
  infrastructure: {
    title: "Infrastructure",
    icon: Building2,
    description: "State-of-the-art infrastructure designed to facilitate a conducive learning environment.",
    features: [
      { title: "Smart Classrooms", desc: "Equipped with projectors and digital learning tools.", icon: Monitor },
      { title: "Auditorium", desc: "Spacious hall for seminars and cultural events.", icon: Users },
      { title: "Laboratories", desc: "Well-equipped science and computer labs.", icon: Zap },
      { title: "Conference Hall", desc: "Modern meeting space for academic discussions.", icon: Users },
      { title: "Canteen", desc: "Hygienic food court for students and staff.", icon: Coffee },
      { title: "Wi-Fi Campus", desc: "High-speed internet access across the campus.", icon: Wifi },
    ]
  },
  library: {
    title: "Library",
    icon: Library,
    description: "A treasure trove of knowledge with vast collections of books, journals, and digital resources.",
    features: [
      { title: "Digital Library", desc: "Access to e-books, e-journals, and online databases.", icon: Monitor },
      { title: "Reading Hall", desc: "Quiet and spacious area for study and research.", icon: BookOpen },
      { title: "Book Bank", desc: "Scheme to support needy and meritorious students.", icon: GraduationCap },
      { title: "Reprographics", desc: "Photocopying and printing facilities available.", icon: Printer },
    ]
  },
  gymkhana: {
    title: "Gymkhana",
    icon: Dumbbell,
    description: "Promoting physical fitness and sportsmanship among students.",
    features: [
      { title: "Multi-Gym", desc: "Modern fitness equipment for strength training.", icon: Dumbbell },
      { title: "Indoor Games", desc: "Facilities for Table Tennis, Chess, and Carrom.", icon: Activity },
      { title: "Outdoor Grounds", desc: "Spacious grounds for Cricket, Football, and Kho-Kho.", icon: MapPin },
      { title: "Yoga Center", desc: "Dedicated space for yoga and meditation.", icon: Heart },
    ]
  },
  nss: {
    title: "National Service Scheme (NSS)",
    icon: Users,
    description: "Inculcating the spirit of social service and community development.",
    features: [
      { title: "Community Service", desc: "Regular camps in adopted villages.", icon: Heart },
      { title: "Social Awareness", desc: "Rallies and campaigns on social issues.", icon: Users },
      { title: "Tree Plantation", desc: "Green initiatives for environmental conservation.", icon: Activity },
      { title: "Blood Donation", desc: "Annual blood donation drives.", icon: Heart },
    ]
  },
  "competitive-exam-centre": {
    title: "Competitive Exam Centre",
    icon: GraduationCap,
    description: "Guiding students for MPSC, UPSC, Banking, and other competitive examinations.",
    features: [
      { title: "Expert Guidance", desc: "Lectures by successful candidates and experts.", icon: Users },
      { title: "Study Material", desc: "Curated books and notes for exam preparation.", icon: BookOpen },
      { title: "Mock Tests", desc: "Regular practice tests to assess performance.", icon: Activity },
      { title: "Reading Room", desc: "24/7 reading facility for aspirants.", icon: Monitor },
    ]
  },
  "other-facilities": {
    title: "Other Facilities",
    icon: MoreHorizontal,
    description: "Additional amenities to support holistic development.",
    features: [
      { title: "Health Center", desc: "First-aid and basic medical assistance.", icon: Activity },
      { title: "Girls' Common Room", desc: "Private space for female students.", icon: Users },
      { title: "Vehicle Parking", desc: "Secure parking for students and staff.", icon: MapPin },
      { title: "Water Purifiers", desc: "Safe drinking water stations on every floor.", icon: Zap },
    ]
  }
};

export default function FacilitiesPage() {
  const [activeTab, setActiveTab] = useState("infrastructure");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = facilitiesData[activeTab];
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
            Campus Facilities
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            World-class infrastructure and amenities to support academic excellence and holistic growth.
          </p>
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
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Navigate</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(facilitiesData).map((key) => {
                const item = facilitiesData[key];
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
                  Facility
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CurrentData.features.map((feature, idx) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <div key={idx} className="group p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#0097B2]/30 transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-[#F0F9FF] border border-[#E0F2FE] flex items-center justify-center mb-4 group-hover:bg-[#0097B2] group-hover:border-[#0097B2] transition-colors duration-300">
                        <FeatureIcon className="w-6 h-6 text-[#0097B2] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <h4 className="text-lg font-bold text-[#234E70] mb-2 group-hover:text-[#0097B2] transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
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
