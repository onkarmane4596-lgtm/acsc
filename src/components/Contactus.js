"use client";

import Link from 'next/link';

export default function ContactUs() {
  const contactCategories = [
    { 
      id: "college-address", 
      name: "College Address", 
      href: "/CONTACT-US/College Address",
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
    },
    { 
      id: "principal-address", 
      name: "Principal Address", 
      href: "/CONTACT-US/Principal Address",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    },
    { 
      id: "hods", 
      name: "HoDs", 
      href: "/CONTACT-US/HoDs",
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    },
    { 
      id: "teaching-staff", 
      name: "Teaching Staff", 
      href: "/CONTACT-US/Teaching Staff",
      icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
    },
    { 
      id: "non-teaching-staff", 
      name: "Non-teaching Staff", 
      href: "/CONTACT-US/Non-teaching-Staff",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5 sm:p-6 md:p-8 overflow-hidden">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4 sm:mb-5">
        <div className="bg-gradient-to-r from-[#0097B2] to-[#234E70] p-2 rounded-lg">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#234E70]">Contact Us</h2>
      </div>

      {/* Contact Categories List */}
      <div className="space-y-2 sm:space-y-3">
        {contactCategories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="flex items-center space-x-3 p-3 sm:p-4 rounded-lg border border-gray-200 hover:border-[#0097B2] hover:bg-gradient-to-r hover:from-[#E6F3FF] hover:to-[#F0F7FF] transition-all duration-300 group"
          >
            <div className="bg-gradient-to-r from-[#0097B2]/10 to-[#234E70]/10 p-2 rounded-lg group-hover:from-[#0097B2]/20 group-hover:to-[#234E70]/20 transition-colors">
              <svg className="w-5 h-5 text-[#0097B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
              </svg>
            </div>
            <span className="flex-1 text-sm sm:text-base font-medium text-gray-700 group-hover:text-[#234E70] transition-colors">
              {category.name}
            </span>
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#0097B2] group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>

      {/* Quick Contact Info */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="bg-gradient-to-r from-[#E6F3FF] to-[#F0F7FF] rounded-lg p-4">
          <h3 className="text-sm font-semibold text-[#234E70] mb-2">Quick Contact</h3>
          <div className="space-y-1 text-xs sm:text-sm text-gray-700">
            <p><strong>Phone:</strong> +91 2162-265077</p>
            <p><strong>Email:</strong> info@acscsatara.ac.in</p>
          </div>
        </div>
      </div>
    </div>
  );
}

