"use client";

import Link from "next/link";

export default function About() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5 sm:p-6 md:p-8 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4 sm:mb-5">
        <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#234E70]">
          About Our College
        </h2>
      </div>

      {/* Short Description */}
      <div className="mb-5 sm:mb-6">
        <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mb-2.5 font-normal">
          Arts, Commerce and Science College, Nagthane, stands as a beacon of
          academic excellence and holistic education in the region. Established
          with a vision to provide quality higher education, the college has
          been committed to nurturing young minds and preparing them for a
          successful future.
        </p>
        <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mb-2.5 font-normal">
          Our institution offers a comprehensive range of programs in Arts,
          Commerce, and Science streams, catering to the diverse academic
          interests and career aspirations of students. With state-of-the-art
          infrastructure, experienced faculty, and a student-centric approach,
          we strive to create an environment that fosters learning, innovation,
          and personal growth.
        </p>
        <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-normal">
          The college is recognized for its commitment to academic excellence,
          research, and community engagement. We take pride in our{" "}
          <span className="font-semibold text-[#0097B2]">
            NAAC Grade &apos;A+&apos; accreditation
          </span>{" "}
          with CGPA 3.42 and continuously work towards enhancing the quality of
          education and student experience.
        </p>
      </div>

      {/* Key Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="bg-gradient-to-br from-[#E6F3FF] to-white p-3 rounded-lg border border-gray-200 text-center">
          <div className="text-2xl sm:text-3xl mb-1">🏆</div>
          <p className="text-xs sm:text-sm font-semibold text-[#234E70]">
            NAAC A+
          </p>
          <p className="text-[10px] sm:text-xs text-gray-600">Accredited</p>
        </div>
        <div className="bg-gradient-to-br from-[#FFF5E6] to-white p-3 rounded-lg border border-gray-200 text-center">
          <div className="text-2xl sm:text-3xl mb-1">📚</div>
          <p className="text-xs sm:text-sm font-semibold text-[#234E70]">
            3 Streams
          </p>
          <p className="text-[10px] sm:text-xs text-gray-600">
            Arts, Commerce, Science
          </p>
        </div>
        <div className="bg-gradient-to-br from-[#E6F3FF] to-white p-3 rounded-lg border border-gray-200 text-center col-span-2 sm:col-span-1">
          <div className="text-2xl sm:text-3xl mb-1">👥</div>
          <p className="text-xs sm:text-sm font-semibold text-[#234E70]">
            95%
          </p>
          <p className="text-[10px] sm:text-xs text-gray-600">
            Placement Rate
          </p>
        </div>
      </div>

      {/* Read More Button */}
      <div className="flex justify-center sm:justify-start">
        <Link
          href="/Aboutus"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          <span>Read More</span>
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
