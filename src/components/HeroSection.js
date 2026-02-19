"use client";

import LeftSidebar from './LeftSidebar';
import Slideshow from './Slideshow';
import RightSidebar from './RightSidebar';

export default function HeroSection({ 
  slideshowProps = {},
  leftSidebarProps = {},
  rightSidebarProps = {}
}) {
  return (
    <section className="w-full pt-1 pb-4 sm:pt-1 sm:pb-6 md:pt-1 md:pb-8 lg:pt-1 lg:pb-10 relative">
      {/* Visual Connection Element to Navbar */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-7xl mx-auto px-2 sm:px-3 md:px-4 lg:px-6 z-10">
        <div className="flex justify-center">
          <div className="w-32 sm:w-48 md:w-64 lg:w-80 h-1 bg-gradient-to-r from-transparent via-[#FFAE50] to-transparent opacity-60"></div>
        </div>
      </div>
      
      <div className="max-w-[95vw] mx-auto px-2 sm:px-3 md:px-4 lg:px-6 relative z-20">
        {/* Hero Section Container - Wider Layout with Better Proportions */}
        <div className="grid grid-cols-1 lg:grid-cols-16 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          
          {/* Mobile Order: Slideshow first, then sidebars stacked */}
          {/* Desktop Order: Left Sidebar, Slideshow, Right Sidebar */}
          
          {/* Left Sidebar - 4/16 columns on large screens (25%) */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <LeftSidebar {...leftSidebarProps} />
          </div>

          {/* Center Slideshow - 8/16 columns on large screens (50%) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <Slideshow {...slideshowProps} />
          </div>

          {/* Right Sidebar - 4/16 columns on large screens (25%) */}
          <div className="lg:col-span-4 order-3 lg:order-3">
            <RightSidebar {...rightSidebarProps} />
          </div>

        </div>
      </div>
    </section>
  );
}
