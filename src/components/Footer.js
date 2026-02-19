"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import VisitorCounter from "./VisitorCounter";

export default function Footer() {
  const [currentYear] = useState(new Date().getFullYear());

  const contact = {
    address: "Arts, Commerce & Science College, Nagthane, Satara - 415519",
    phone: "+91 2162 265077",
    email: "info@acscsatara.ac.in",
    principal: "Principal's Office",
  };

  const externalLinks = [
    { name: "Shivaji University", href: "https://www.unishivaji.ac.in/" },
    { name: "Vivekanand Shikshan Sanstha", href: "#" },
    { name: "UGC Official", href: "https://www.ugc.gov.in/" },
    { name: "Maharashtra Government", href: "https://www.maharashtra.gov.in/" },
    { name: "National Scholarships", href: "https://scholarships.gov.in/" },
    { name: "Maharashtra DBT", href: "#" },
    { name: "NPTEL Courses", href: "https://nptel.ac.in/" },
    { name: "SWAYAM", href: "https://swayam.gov.in/" },
    { name: "Digital Library", href: "#" }
  ];

  return (
    <footer className="bg-gradient-to-b from-[#234E70] via-[#1a3d57] to-[#234E70] text-white relative overflow-hidden">

      {/* Light Glow Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-60 h-60 bg-[#0097B2] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#0097B2] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 py-8">

        {/* ========== TOP: 3 COLUMN LAYOUT ========== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6">

          {/* ========== COLUMN 1: COLLEGE INFO + NAAC + VISITOR COUNT ========== */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#FFAE50]">ACSC Satara</h3>
            <p className="text-sm leading-relaxed opacity-90">
              Arts, Commerce and Science College <br /> Nagthane, Satara
            </p>

            {/* NAAC BOX */}
            <div className="bg-white/10 border border-[#0097B2]/40 rounded-lg p-3 w-fit backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0097B2] to-[#234E70] text-white rounded-md flex justify-center items-center font-bold text-xl shadow-md">A+</div>
                <div>
                  <p className="font-semibold text-[#FFAE50]">NAAC Grade A+</p>
                  <p className="text-xs text-white/70">Accredited Excellence</p>
                </div>
              </div>
              <p className="text-xs mt-2 text-white/70">
                Established 2000 • Recognized by UGC
              </p>
            </div>

            {/* VISITOR COUNTER - Using the redesigned component */}
            <div className="w-full">
              <VisitorCounter />
            </div>
          </div>

          {/* ========== COLUMN 2: IMPORTANT LINKS ========== */}
          <div>
            <h3 className="text-lg font-semibold text-[#FFAE50] mb-3">Important Links</h3>
            <ul className="space-y-1.5">
              {externalLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    target="_blank"
                    className="text-sm text-white/90 hover:text-[#FFAE50] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ========== COLUMN 3: CONTACT + SOCIAL + MAP ========== */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#FFAE50] mb-3">Contact</h3>

            <div className="space-y-2 mb-4 text-sm opacity-90">
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 text-[#FFAE50] mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {contact.address}
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#FFAE50] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${contact.phone}`} className="hover:text-[#FFAE50] transition-colors duration-200">
                  {contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#FFAE50] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${contact.email}`} className="hover:text-[#FFAE50] transition-colors duration-200">
                  {contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#FFAE50] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {contact.principal}
              </p>
            </div>

            {/* SOCIAL ICONS */}
            <div>
              <h4 className="text-sm font-semibold text-[#FFAE50] mb-2">Follow Us</h4>
              <div className="flex gap-2">
                {/* Facebook */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 border border-white/20 rounded-md flex justify-center items-center hover:bg-[#1877F2] hover:border-[#1877F2] hover:scale-110 transition-all duration-300 group"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                
                {/* LinkedIn */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 border border-white/20 rounded-md flex justify-center items-center hover:bg-[#0077B5] hover:border-[#0077B5] hover:scale-110 transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                
                {/* YouTube */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 border border-white/20 rounded-md flex justify-center items-center hover:bg-[#FF0000] hover:border-[#FF0000] hover:scale-110 transition-all duration-300 group"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* MAP - Below Contact Section */}
            <div className="mt-4">
              <div className="rounded-lg overflow-hidden border border-white/20 shadow-md h-[150px]">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&z=15&output=embed`}
                  className="w-full h-full"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>

        {/* ========== COPYRIGHT ROW ========== */}
        <div className="border-t border-white/20 pt-4 flex flex-col md:flex-row justify-between items-center text-sm opacity-80 gap-2">
          <p>© {currentYear} ACSC Satara. All rights reserved.</p>
          <p>
            Designed & Powered by{" "}
            <a 
              href="https://techsarthiservices.in" 
              target="_blank" 
              className="text-[#FFAE50] font-medium hover:text-[#FFD700] transition-colors duration-200 hover:underline"
            >
              Techsarthi
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}

