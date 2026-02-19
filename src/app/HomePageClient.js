"use client";

import CollegeOverview from "@/components/CollegeOverview";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LeftSidebar from "@/components/LeftSidebar";
import MainContentSection from "@/components/MainContentSection";
import Navbar from "@/components/Navbar";
import NewsHighlights from "@/components/NewsHighlights";
import ProfileCards from "@/components/ProfileCards";
import RightSidebar from "@/components/RightSidebar";
import ScrollAnimation from "@/components/ScrollAnimation";
import SectionSeparator from "@/components/SectionSeparator";
import Slideshow from "@/components/Slideshow";
import Testimonials from "@/components/Testimonials";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from 'react';

// NEW COMPONENTS (You already provided these two)
import PrincipalsDesk from "@/components/PrincipalsDesk";
import RecentActivities from "@/components/RecentActivities";
import WeAreInNews from "@/components/WeAreInNews";
import DepartmentShowcase from "@/components/DepartmentShowcase";
import Diagnostic from "@/components/Diagnostic";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const { hash } = window.location;
    if (hash === '#quick-navigation') {
      requestAnimationFrame(() => {
        const el = document.getElementById('quick-navigation');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, []);

  // Handle scroll to show/hide button
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      setShowScrollTop(scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 overflow-x-hidden">

      {/* Header Section */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Hero Section */}
      <ScrollAnimation direction="fadeUp" delay={0}>
        <section className="w-full pt-3 sm:pt-4 md:pt-5 pb-0">
          <div className="w-full px-2 sm:px-3 md:px-4 lg:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-5 lg:gap-6">

              {/* Left Sidebar */}
              <ScrollAnimation direction="slideLeft" delay={150} duration={900} className="lg:col-span-2">
                <LeftSidebar />
              </ScrollAnimation>

              {/* Center Slideshow */}
              <ScrollAnimation direction="zoom" delay={300} duration={1000} className="lg:col-span-8">
                <Slideshow />
              </ScrollAnimation>

              {/* Right Sidebar */}
              <ScrollAnimation direction="slideRight" delay={150} duration={900} className="lg:col-span-2">
                <RightSidebar />
              </ScrollAnimation>

            </div>
          </div>
        </section>
      </ScrollAnimation>

      {/* News Highlights */}
      <ScrollAnimation direction="slideLeft" delay={50} duration={850}>
        <section className="pt-0 pb-0">
          <NewsHighlights />
        </section>
      </ScrollAnimation>

      {/* Principals Desk */}
      <ScrollAnimation direction="slideLeft" delay={50} duration={850}>
        <section className="pt-0 pb-0">
          <PrincipalsDesk />
        </section>
      </ScrollAnimation>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] relative overflow-hidden">

        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#0097B2]/5 to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-[#FFAE50]/5 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-0 my-0">

          {/* Notices / Announcements */}
          <ScrollAnimation direction="slideUp" delay={100} duration={1000}>
            <section className="pb-4">
              <MainContentSection />
            </section>
          </ScrollAnimation>

          {/* About & Achievements */}
          <ScrollAnimation direction="slideRight" delay={150} duration={1000}>
            <section className="pb-4">
              <CollegeOverview />
            </section>
          </ScrollAnimation>

          {/* Department Showcase */}
          <ScrollAnimation direction="fadeUp" delay={200} duration={1000}>
            <section className="pb-4">
              <DepartmentShowcase />
            </section>
          </ScrollAnimation>

          {/* Profile Cards */}
          <ScrollAnimation direction="slideDown" delay={200} duration={1000}>
            <section className="pt-4">
              <ProfileCards />
            </section>
          </ScrollAnimation>

          <ScrollAnimation direction="fade" delay={250} duration={600}>
            <SectionSeparator />
          </ScrollAnimation>

          {/* NEW DESIGN — SIDE-BY-SIDE SECTION */}
          <ScrollAnimation direction="fadeUp" delay={150} duration={800}>
            <section className="pt-4 sm:pt-6 pb-6 sm:pb-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 md:gap-6">

                {/* LEFT → WE ARE IN NEWS (1 card slider) */}
                <div className="lg:col-span-5 order-1 lg:order-1">
                  <WeAreInNews />
                </div>

                {/* RIGHT → RECENT ACTIVITIES (2 card slider) */}
                <div className="lg:col-span-7 order-2 lg:order-2">
                  <RecentActivities />
                </div>

              </div>
            </section>
          </ScrollAnimation>

        </div>
      </main>

      {/* Testimonials */}
      <Testimonials />

      {/* Footer Separator */}
      <ScrollAnimation direction="fade" delay={100}>
        <SectionSeparator />
      </ScrollAnimation>

      {/* Footer */}
      <ScrollAnimation direction="fadeUp" delay={150}>
        <Footer />
      </ScrollAnimation>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 bg-gradient-to-br from-[#234E70] via-[#0097B2] to-[#234E70] text-white p-4 rounded-full shadow-[0_8px_30px_rgba(0,151,178,0.4)] hover:shadow-[0_12px_40px_rgba(0,151,178,0.6)] hover:from-[#FFAE50] hover:via-[#FFC870] hover:to-[#B6862C] transition-all duration-500 group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 backdrop-blur-sm border-2 border-white/20 ${showScrollTop
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        aria-label="Scroll to top"
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-300 group-hover:-translate-y-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* Diagnostics Panel - ONLY FOR DEBUGGING */}
      <Diagnostic />
    </div>
  );
}
