"use client";

import { useState } from 'react';

export default function TopActionButtons({ buttons = [] }) {
  const [activeButton, setActiveButton] = useState('downloads');

  // Default buttons if none provided from backend
  const defaultButtons = [
    {
      id: 'downloads',
      title: 'Downloads',
      shortTitle: 'Downloads',
      description: 'Important documents and forms',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
        </svg>
      ),
      color: 'from-[#FFAE50] to-[#B6862C]',
      content: 'downloads'
    }
  ];

  const displayButtons = buttons.length > 0 ? buttons : defaultButtons;

  const renderResults = () => {
    switch (activeButton) {
      case 'downloads':
        return <DownloadsResults />;
      default:
        return <DownloadsResults />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Top Action Bar - Horizontal Layout */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-1">
        <div className="flex justify-around items-center">
          {displayButtons.map((button) => (
            <button
              key={button.id}
              onClick={() => setActiveButton(button.id)}
              className={`relative flex-1 mx-1 px-3 py-3 sm:px-4 sm:py-4 rounded-lg transition-all duration-500 ease-in-out transform touch-manipulation focus:outline-none focus:ring-4 focus:ring-[#FFAE50]/30 overflow-hidden ${
                activeButton === button.id
                  ? 'bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white shadow-xl scale-105 border-2 border-white/20 animate-golden-glow'
                  : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-[#FFAE50]/10 hover:to-[#B6862C]/10 hover:shadow-lg hover:scale-102 hover:border hover:border-[#FFAE50]/20'
              }`}
              aria-label={button.description}
              role="tab"
              aria-selected={activeButton === button.id}
            >
              {/* Animated Background Glow */}
              {activeButton === button.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFAE50] to-[#B6862C] opacity-20 animate-pulse rounded-lg"></div>
              )}
              
              {/* Shimmer Effect for Active Tab */}
              {activeButton === button.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-lg"></div>
              )}
              
              <div className="relative z-10 flex flex-col items-center space-y-1 sm:space-y-2">
                {/* Icon with Enhanced Animation */}
                <div className={`transition-all duration-500 ease-out transform ${
                  activeButton === button.id 
                    ? 'scale-110 rotate-3 drop-shadow-lg' 
                    : 'hover:scale-105 hover:rotate-1 group-hover:drop-shadow-md'
                }`}>
                  {button.icon}
                </div>
                
                {/* Label with Smooth Typography Transition */}
                <span className={`text-xs sm:text-sm font-semibold transition-all duration-500 ease-out ${
                  activeButton === button.id 
                    ? 'text-white font-bold tracking-wide drop-shadow-sm' 
                    : 'text-gray-700 hover:text-[#FFAE50]'
                }`}>
                  <span className="hidden sm:inline">{button.title}</span>
                  <span className="sm:hidden">{button.shortTitle}</span>
                </span>
                
                {/* Enhanced Active Indicator */}
                {activeButton === button.id && (
                  <div className="flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
                    <div className="w-1 h-1 bg-white/80 rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping animation-delay-200"></div>
                  </div>
                )}
              </div>
              
              {/* Hover Ripple Effect */}
              <div className="absolute inset-0 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFAE50]/0 to-[#B6862C]/0 hover:from-[#FFAE50]/5 hover:to-[#B6862C]/5 transition-all duration-300"></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Results Section - Dynamic Content */}
      <div className="min-h-[400px] sm:min-h-[500px]">
        {renderResults()}
      </div>
    </div>
  );
}

// Results Components
function DownloadsResults() {
  const downloadItems = [
    {
      id: 1,
      title: "Academic Calendar 2024-25",
      type: "PDF",
      size: "2.5 MB",
      date: "2025-01-15"
    },
    {
      id: 2,
      title: "Examination Form Template",
      type: "PDF",
      size: "1.2 MB",
      date: "2025-01-14"
    },
    {
      id: 3,
      title: "Student Handbook",
      type: "PDF",
      size: "5.8 MB",
      date: "2025-01-13"
    }
  ];

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#234E70] mb-2">Downloads</h2>
        <p className="text-sm text-gray-600">Important documents and forms for students and faculty</p>
      </div>
      
      <div className="space-y-3">
        {downloadItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">{item.title}</h3>
                <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                  <span>{item.type}</span>
                  <span>{item.size}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
            <button className="bg-[#0097B2] hover:bg-[#007A9B] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 flex items-center space-x-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
              <span>Download</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

