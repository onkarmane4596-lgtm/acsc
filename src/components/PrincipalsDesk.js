"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function PrincipalsDesk() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const principalData = {
    name: "Captain Dr. Mahesh Gaikwad",
    designation: "In Charge Principal",
    image: "/DEV_1772.JPG",
    greeting: "Welcome and Greetings to All,",
    fullMessage: `It is with immense honor that I welcome you to Arts, Commerce and Science College, Nagthane. Our institution, part of Shri Swami Vivekanand Shikshan Sanstha, Kolhapur, stands as a beacon of academic excellence and holistic education.

Established with the noble vision of our founder, Shikshanmaharshi Dr. Bapuji Salunkhe, we are committed to providing quality higher education while instilling values that shape responsible citizens. We take pride in our NAAC Grade 'A+' accreditation with CGPA 3.42, reflecting our commitment to excellence.

Our institution offers comprehensive programs in Arts, Commerce, and Science streams, with state-of-the-art infrastructure and experienced faculty. We strive to create an environment that fosters learning, innovation, and personal growth, equipping students with knowledge, values, and leadership skills to contribute meaningfully to society.`,
    shortMessage: `It is with immense pride and honor that I welcome you to Arts, Commerce and Science College, Nagthane. Our esteemed institution, part of Shri Swami Vivekanand Shikshan Sanstha, Kolhapur, stands as a beacon of academic excellence and holistic education in the region.

We take immense pride in our NAAC Grade 'A+' accreditation with CGPA 3.42, which reflects our unwavering commitment to academic excellence. Our institution offers comprehensive programs in Arts, Commerce, and Science streams, with state-of-the-art infrastructure and experienced faculty dedicated to nurturing young minds.`
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isModalOpen]);

  return (
    <section className="relative w-full py-6 sm:py-8 md:py-10">
      {/* Compact Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#234E70] to-[#1a3d5a] rounded-xl shadow-xl overflow-hidden border border-[#0097B2]/20">

          {/* Content Container */}
          <div className="relative p-4 sm:p-6 md:p-8">

            {/* Compact Title */}
            <div className="text-center mb-4 sm:mb-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                {"From Principal's Desk"}
              </h2>
              <div className="h-0.5 w-24 mx-auto bg-gradient-to-r from-transparent via-[#FFAE50] to-transparent"></div>
            </div>

            {/* Compact Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-center">

              {/* Left Column - Compact Image */}
              <div className="lg:col-span-1 flex justify-center lg:justify-start">
                <div className="relative group">
                  <div className="relative w-50 h-60 sm:w-50 sm:h-60 md:w-80 md:h-80 rounded-lg overflow-hidden shadow-lg border-2 border-white/30 bg-gradient-to-br from-[#0097B2]/20 to-[#234E70]/20">
                    <Image
                      src={principalData.image}
                      alt={principalData.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback handling (Next/Image passes a native event)
                        const target = e.target;
                        if (target) {
                          target.style.display = 'none';
                          const nextSibling = target.nextSibling;
                          if (nextSibling) {
                            nextSibling.style.display = 'flex';
                          }
                        }
                      }}
                    />

                    {/* Fallback Placeholder */}
                    <div className="hidden w-full h-full bg-gradient-to-br from-[#234E70] via-[#0097B2] to-[#B6862C] items-center justify-center text-white">
                      <div className="text-center p-4">
                        <div className="text-3xl mb-2">👨‍🏫</div>
                        <div className="text-xs font-semibold">{principalData.name}</div>
                      </div>
                    </div>
                  </div>

                  {/* Name Badge */}
                  <div className="mt-3 text-center">
                    <p className="text-white font-semibold text-xs sm:text-sm">{principalData.name}</p>
                    <p className="text-white/80 text-[10px] sm:text-xs">{principalData.designation}</p>
                  </div>
                </div>
              </div>

              {/* Right Column - Compact Message */}
              <div className="lg:col-span-2 flex flex-col justify-center">
                <div className="space-y-3 sm:space-y-4">

                  {/* Greeting */}
                  <p className="text-[#FFAE50] text-base sm:text-lg md:text-xl font-semibold italic">
                    {principalData.greeting}
                  </p>

                  {/* Short Message */}
                  <div className="text-white/90 text-sm sm:text-base leading-relaxed text-justify">
                    <p className="line-clamp-3 sm:line-clamp-7">
                      {principalData.shortMessage}
                    </p>
                  </div>

                  {/* Read Full Message Button */}
                  <div className="pt-2">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="group relative px-6 py-2.5 sm:px-8 sm:py-3 bg-gradient-to-r from-[#FFAE50] to-[#B6862C] hover:from-[#B6862C] hover:to-[#FFAE50] text-white font-semibold text-sm sm:text-base rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Read Full Message
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Popup for Full Message - Wide Horizontal Layout */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-3 bg-white/90 backdrop-blur-sm animate-fadeIn overflow-y-auto"
          onClick={(e) => {
            // Close modal when clicking on backdrop (outside the modal content)
            if (e.target === e.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div
            className="relative w-full max-w-[95vw] xl:max-w-[90vw] rounded-xl overflow-hidden animate-scaleIn my-4 principal-modal-container"
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(24px) saturate(180%)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              boxShadow: '0 25px 80px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.8) inset, 0 1px 3px rgba(0, 0, 0, 0.1) inset',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              maxWidth: '95vw',
            }}
            onClick={(e) => {
              // Prevent modal from closing when clicking inside modal content
              e.stopPropagation();
            }}
          >

            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 z-50 w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 rounded-full shadow-md transition-all duration-200 hover:scale-110 group border border-gray-300"
              aria-label="Close modal"
            >
              <svg
                className="w-4 h-4 text-gray-600 group-hover:text-[#234E70] transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content - Wide Horizontal Frame */}
            <div className="flex flex-col lg:flex-row">

              {/* Left Side - Image */}
              <div className="lg:w-52 xl:w-60 flex-shrink-0 bg-gradient-to-b from-[#f8f7f5] to-[#f0efed] p-4 lg:p-5 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
                <div className="relative w-32 h-40 sm:w-40 sm:h-48 md:w-44 md:h-56 lg:w-100 lg:h-75 xl:w-100 xl:h-75">
                  <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg border-2 border-white/30 bg-gradient-to-br from-[#0097B2]/20 to-[#234E70]/20">
                    <Image
                      src={principalData.image}
                      alt={principalData.name}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        const target = e.target;
                        if (target) {
                          target.style.display = 'none';
                          const nextSibling = target.nextSibling;
                          if (nextSibling) {
                            nextSibling.style.display = 'flex';
                          }
                        }
                      }}
                    />

                    {/* Fallback Placeholder */}
                    <div className="hidden w-full h-full bg-gradient-to-br from-[#234E70] via-[#0097B2] to-[#B6862C] items-center justify-center text-white">
                      <div className="text-center p-4">
                        <div className="text-3xl mb-2">👨‍🏫</div>
                        <div className="text-xs font-semibold">{principalData.name}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Message Content */}
              <div className="flex-1 p-4 sm:p-5 lg:p-6 xl:p-7">
                <div className="h-full flex flex-col">

                  {/* Header Section */}
                  <div className="mb-3 pb-2 border-b border-gray-200">
                    <span className="inline-block px-2 py-0.5 bg-[#8B4513] text-white text-[10px] font-semibold rounded uppercase tracking-wide mb-2">
                      {"Principal's Message"}
                    </span>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#234E70] italic leading-tight mb-1">
                      {"From the Principal's Desk"}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#234E70] font-medium">
                      {principalData.greeting}
                    </p>
                  </div>

                  {/* Message Content */}
                  <div className="flex-1 space-y-2 text-gray-700 text-xs sm:text-sm leading-relaxed">
                    {principalData.fullMessage.split('\n\n').map((paragraph, index) => (
                      paragraph.trim() && (
                        <p key={index} className="text-justify">
                          {paragraph.trim()}
                        </p>
                      )
                    ))}
                  </div>

                  {/* Signature Section */}
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-[#234E70] font-bold text-sm sm:text-base mb-0.5">
                      {principalData.name}
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {principalData.designation}
                    </p>
                    <p className="text-gray-500 text-[10px] sm:text-xs mt-0.5">
                      Arts, Commerce and Science College, Nagthane
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
