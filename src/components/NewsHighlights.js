"use client";

import { useState, useEffect, useRef } from 'react';

export default function NewsHighlights({ newsItems = [] }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // Default news items
  const defaultNewsItems = [
    { id: 1, title: "NAAC Grade 'A+' Accreditation Achieved with CGPA 3.42" },
    { id: 2, title: "New Advanced Science Laboratory Inaugurated" },
    { id: 3, title: "Annual Sports Day Celebration - Over 500 Students Participated" },
    { id: 4, title: "Research Paper Published in International Journal by Faculty" },
    { id: 5, title: "Student Placement Drive - 95% Success Rate Achieved" },
    { id: 6, title: "Cultural Fest 'Rangoli 2025' Successfully Organized" },
    { id: 7, title: "Guest Lecture by Eminent Professor from IIT Mumbai" },
    { id: 8, title: "College Website Redesign and Digital Transformation Launched" },
    { id: 9, title: "Library Digital Resources Expanded - 10,000+ E-books Added" },
    { id: 10, title: "Student Scholarship Program - 50 Students Benefited" }
  ];

  const displayItems = newsItems.length > 0 ? newsItems : defaultNewsItems;

  // Continuous ticker movement
  useEffect(() => {
    if (displayItems.length <= 1 || isPaused || !contentRef.current) return;

    const scrollSpeed = 1.2;
    let animationId;

    const animate = () => {
      setScrollPosition((prev) => {
        const contentWidth = contentRef.current?.scrollWidth || 0;

        if (prev >= contentWidth / 2) return 0;
        return prev + scrollSpeed;
      });
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => animationId && cancelAnimationFrame(animationId);
  }, [displayItems.length, isPaused]);

  const duplicatedItems = [...displayItems, ...displayItems];

  // Manual controls
  const handlePrevious = () => {
    setScrollPosition((prev) => Math.max(0, prev - 600));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 2000);
  };

  const handleNext = () => {
    setScrollPosition((prev) => prev + 600);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 2000);
  };

  const handleTogglePause = () => setIsPaused(!isPaused);

  return (
    <section
      className="
        relative w-full bg-white shadow-md rounded-lg
        pt-3 sm:pt-3 md:pt-3
      "
    >
      <div className="flex flex-row items-stretch h-10 sm:h-10 md:h-10 relative border-2 border-[#FFAE50] rounded-lg">

        {/* Left Section - STATIC, CLEAN */}
        <div className="bg-[#FFAE50] flex-shrink-0 px-3 sm:px-5 flex items-center justify-center h-full rounded-l-lg">
          <div className="flex items-center gap-2">

            {/* Speaker Icon (static) */}
            <div className="bg-white/20 rounded-lg p-1.5 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217z"></path>
              </svg>
            </div>

            <span className="text-white font-bold text-xs sm:text-sm md:text-base uppercase whitespace-nowrap">
              News Highlights
            </span>

          </div>
        </div>

        {/* Main News Ticker Area - CLEAN */}
        <div
          ref={containerRef}
          className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] overflow-hidden h-full relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* Ticker Content */}
          <div
            ref={contentRef}
            className="flex items-center h-full whitespace-nowrap"
            style={{ transform: `translateX(-${scrollPosition}px)` }}
          >
            {duplicatedItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-6 flex-shrink-0"
              >
                {/* Bullet point attached to the text */}
                <div className="w-1.5 h-1.5 bg-white rounded-full opacity-90 flex-shrink-0"></div>

                <span className="text-white font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Controls - CLEAN */}
        <div className="hidden sm:flex bg-[#FFAE50] px-4 items-center gap-2 rounded-r-lg">
          <button
            onClick={handlePrevious}
            className="text-white p-2 hover:bg-white/20 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleTogglePause}
            className="text-white p-2 hover:bg-white/20 rounded-lg"
          >
            {isPaused ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"></path>
              </svg>
            )}
          </button>

          <button
            onClick={handleNext}
            className="text-white p-2 hover:bg-white/20 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
