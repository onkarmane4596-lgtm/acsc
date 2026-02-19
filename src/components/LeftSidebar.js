"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function LeftSidebar() {
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState('academics');

  const menuItems = [
    {
      id: 'academics',
      title: 'ACADEMICS',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      href: '/Academics'
    },
    {
      id: 'facilities',
      title: 'FACILITIES',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H2a1 1 0 01-1-1V6a1 1 0 011-1h1V4z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/facilities'
    },
    {
      id: 'courses',
      title: 'COURSES',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/courses'
    },
    {
      id: 'activities',
      title: 'ACTIVITIES',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm3-1a1 1 0 011-1h2a1 1 0 011 1v1H9V5z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/activities'
    },
    {
      id: 'students-corner',
      title: "STUDENTS' CORNER",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
        </svg>
      ),
      href: '/students'
    },
    {
      id: 'college-publication',
      title: 'COLLEGE PUBLICATION',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/college-publication'
    },
    {
      id: 'distance-learning',
      title: 'DISTANCE LEARNING',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/distance-learning'
    },
    {
      id: 'admission',
      title: 'ADMISSION',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/admission'
    },
    {
      id: 'alumni',
      title: 'ALUMNI',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/alumni'
    },
    {
      id: 'code-of-conduct',
      title: 'CODE OF CONDUCT',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/code-of-conduct'
    },
    {
      id: 'collaboration',
      title: 'COLLABORATION',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
        </svg>
      ),
      href: '/collaboration'
    },
    {
      id: 'academic-calendar',
      title: 'ACADEMIC & ADMINISTRATIVE CALENDAR',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/calendar'
    },
    {
      id: 'audit-certification',
      title: 'AUDIT & CERTIFICATION',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/audit-certification'
    },
    {
      id: 'rti',
      title: 'RTI',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
        </svg>
      ),
      href: '/rti'
    },
    // {
    //   id: 'gallery',
    //   title: 'GALLERY',
    //   icon: (
    //     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    //       <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"/>
    //     </svg>
    //   ),
    //   href: '/gallery'
    // }
  ];


  return (
<div id="quick-navigation" className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-[380px] sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] flex flex-col relative">
{/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-2 sm:p-2.5 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
          </svg>
          <h3 className="text-xs sm:text-sm font-medium">QUICK NAVIGATION</h3>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-2 sm:p-2.5 pb-2">
          <div className="space-y-1 sm:space-y-1.5">
            {menuItems.map((item) => {
              // Encode spaces in href for routes with spaces
              const encodedHref = item.href.replace(/ /g, '%20');
              const isActive = pathname === item.href || pathname === encodedHref || pathname?.startsWith(item.href + '/') || pathname?.startsWith(encodedHref + '/');
              return (
                <Link
                  key={item.id}
                  href={encodedHref}
                  onClick={() => setActiveItem(item.id)}
                  className={`w-full flex items-center space-x-2 sm:space-x-2.5 px-2 sm:px-2.5 py-1.5 sm:py-2 text-left rounded-lg transition-all duration-200 group touch-manipulation focus:outline-none focus:ring-2 focus:ring-[#FFAE50]/30 ${
                    isActive || activeItem === item.id
                      ? 'bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#0097B2] hover:shadow-sm'
                  }`}
                  aria-label={item.title}
                >
                  <div className={`flex-shrink-0 transition-colors duration-200 ${
                    isActive || activeItem === item.id ? 'text-white' : 'text-[#0097B2] group-hover:text-[#0097B2]'
                  }`}>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className={`text-[11px] sm:text-xs font-normal truncate leading-tight ${
                      isActive || activeItem === item.id ? 'text-white' : 'text-gray-700 group-hover:text-[#0097B2]'
                    }`}>
                      {item.title}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}