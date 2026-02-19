"use client";

import { useEffect, useState } from 'react';
import About from './About';
import Achievements from './Achievements';
import Downloads from './Downloads';

export default function AboutAchievementsSection({ achievements = [] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative w-full py-4 sm:py-5 md:py-6 overflow-hidden">
      {/* Creative Background with Multiple Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#FFF5E6]">
        {/* Animated Background Pattern 1 - Diagonal Waves */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#0097B2]/10 to-transparent transform -skew-y-12"></div>
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-[#FFAE50]/10 to-transparent transform skew-y-12"></div>
        </div>

        {/* Animated Background Pattern 2 - Circular Orbs */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#0097B2]/20 to-[#234E70]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-[#FFAE50]/20 to-[#B6862C]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-[#0097B2]/15 to-[#FFAE50]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Decorative Border Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#0097B2] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFAE50] to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Title */}
        <div className={`text-center mb-4 sm:mb-5 md:mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <div className="inline-flex items-center space-x-3 mb-2">
            <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-[#0097B2] to-[#FFAE50] rounded-full"></div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#234E70]">
              College Overview
            </h2>
            <div className="h-1 w-12 sm:w-16 bg-gradient-to-l from-[#0097B2] to-[#FFAE50] rounded-full"></div>
          </div>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
            Discover our institution&apos;s legacy, values, and remarkable achievements
          </p>

        </div>

        {/* About and Achievements/Downloads Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '200ms' }}>
          {/* About Component - Left Column */}
          <div className="relative order-1 lg:order-1">
            {/* Decorative Corner Element */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#0097B2] opacity-30 hidden lg:block"></div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-[#FFAE50] opacity-30 hidden lg:block"></div>

            <div className="relative h-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px]">
              <About />
            </div>
          </div>

          {/* Right Column - Achievements (top) and Downloads (bottom) */}
          <div className="relative space-y-3 sm:space-y-4 md:space-y-4 flex flex-col h-full order-2 lg:order-2">
            {/* Decorative Corner Element */}
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[#0097B2] opacity-30 hidden lg:block"></div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[#FFAE50] opacity-30 hidden lg:block"></div>

            {/* Achievements Component - Top */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[350px] md:min-h-[400px]">
              <Achievements achievements={achievements} />
            </div>

            {/* Downloads Component - Bottom */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[350px] md:min-h-[400px]">
              <Downloads />
            </div>
          </div>
        </div>

        {/* Decorative Bottom Accent */}
        <div className={`mt-4 sm:mt-5 md:mt-6 flex justify-center transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '400ms' }}>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#0097B2] rounded-full animate-pulse"></div>
            <div className="w-16 sm:w-24 h-0.5 bg-gradient-to-r from-[#0097B2] via-[#FFAE50] to-[#0097B2]"></div>
            <div className="w-2 h-2 bg-[#FFAE50] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}



