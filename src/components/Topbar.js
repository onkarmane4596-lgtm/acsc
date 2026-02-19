"use client";

import Link from "next/link";
import { useState } from "react";

export default function TopBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);

  return (
    <div className="text-white text-xs bg-gradient-to-r from-[#234E70] to-[#0097B2] py-1 sm:py-1.5 md:py-2 relative z-50">
      <div className="max-w-7xl mx-auto px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8">
        {/* Mobile Layout */}
        <div className="sm:hidden">
          {/* Contact Info - Mobile */}
          <div className="flex flex-col space-y-1 py-1">
            <span className="flex items-center text-xs">
              <svg
                className="w-3 h-3 mr-1.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="truncate">02162-265077</span>
            </span>
            <span className="flex items-center text-xs">
              <svg
                className="w-3 h-3 mr-1.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span className="truncate">acc_nagthane@yahoo.com</span>
            </span>
          </div>

          {/* Mobile Menu Button */}
          <div className="border-t border-white/20 pt-2 mt-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center justify-between w-full bg-white/10 hover:bg-white/20 rounded px-3 py-2 transition-colors duration-200"
            >
              <span className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-xs font-medium">Quick Links</span>
              </span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isMobileMenuOpen ? "rotate-180" : ""
                  }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
              <div className="mt-2 space-y-1 bg-white/5 rounded border border-white/10 p-2">
                <Link
                  href="/gallery"
                  className="flex items-center space-x-2 hover:bg-white/10 rounded px-2 py-1.5 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-medium">GALLERY</span>
                </Link>

                <Link
                  href="/CONTACT-US"
                  className="flex items-center space-x-2 hover:bg-white/10 rounded px-2 py-1.5 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-medium">CONTACT US</span>
                </Link>

                {/* Mobile Logins Section */}
                <div className="pt-2 mt-2 border-t border-white/10">
                  <p className="px-2 text-[10px] text-white/50 font-bold uppercase tracking-wider mb-1">Logins</p>

                  <Link href="/login" className="flex items-center space-x-2 hover:bg-white/10 rounded px-2 py-1.5 transition-colors duration-200 text-[#FFAE50]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFAE50]"></span>
                    <span className="text-xs font-medium">Student Login</span>
                  </Link>

                  <Link href="/department/login" className="flex items-center space-x-2 hover:bg-white/10 rounded px-2 py-1.5 transition-colors duration-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50"></span>
                    <span className="text-xs font-medium">Department Login</span>
                  </Link>

                  <Link href="/admin/login" className="flex items-center space-x-2 hover:bg-white/10 rounded px-2 py-1.5 transition-colors duration-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50"></span>
                    <span className="text-xs font-medium">Admin / Staff Login</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden sm:flex items-center justify-between">
          {/* Left side - Contact Info */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <span className="flex items-center text-xs lg:text-sm">
              <svg className="w-3 h-3 lg:w-4 lg:h-4 mr-1.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="truncate">02162-265077</span>
            </span>
            <span className="flex items-center text-xs lg:text-sm">
              <svg className="w-3 h-3 lg:w-4 lg:h-4 mr-1.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span className="truncate">acc_nagthane@yahoo.com</span>
            </span>
          </div>

          {/* Right side - Navigation Links */}
          <div className="flex items-center space-x-3 lg:space-x-4 xl:space-x-6">
            <Link
              href="/gallery"
              className="flex items-center space-x-1.5 hover:text-[#FFAE50] transition-colors duration-200 group"
            >
              <svg className="w-3 h-3 lg:w-4 lg:h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              <span className="text-xs lg:text-sm font-medium whitespace-nowrap">
                GALLERY
              </span>
            </Link>

            <Link
              href="/CONTACT-US"
              className="flex items-center space-x-1.5 hover:text-[#FFAE50] transition-colors duration-200 group"
            >
              <svg className="w-3 h-3 lg:w-4 lg:h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs lg:text-sm font-medium whitespace-nowrap hidden lg:inline">
                CONTACT US
              </span>
              <span className="text-xs lg:text-sm font-medium whitespace-nowrap lg:hidden">
                CONTACT
              </span>
            </Link>

            {/* Desktop Logins Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsLoginDropdownOpen(true)}
              onMouseLeave={() => setIsLoginDropdownOpen(false)}
            >
              <button
                className="flex items-center space-x-1.5 hover:text-[#FFAE50] transition-colors duration-200 group focus:outline-none"
              >
                <svg className="w-3 h-3 lg:w-4 lg:h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-xs lg:text-sm font-medium whitespace-nowrap">
                  LOGINS
                </span>
                <svg className={`w-3 h-3 transition-transform ${isLoginDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute right-0 top-full pt-2 w-48 transition-all duration-200 origin-top-right
                        ${isLoginDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}
                    `}
              >
                <div className="bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden py-1 text-gray-700">
                  <Link href="/department/login" className="block px-4 py-2 text-sm hover:bg-[#E6F3FF] hover:text-[#0097B2] transition-colors">
                    Department Login
                  </Link>
                  <Link href="/admin/login" className="block px-4 py-2 text-sm hover:bg-[#E6F3FF] hover:text-[#0097B2] transition-colors">
                    Admin / Staff Login
                  </Link>
                  <div className="border-t border-gray-100 my-1"></div>
                  <Link href="/login" className="block px-4 py-2 text-sm font-bold text-[#234E70] hover:bg-[#E6F3FF] hover:text-[#0097B2] transition-colors">
                    Student Login
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
