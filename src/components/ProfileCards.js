"use client";

import Image from 'next/image';
import { useState } from 'react';

export default function ProfileCards({ profiles = [] }) {
  const [imageErrors, setImageErrors] = useState({});

  // Default profiles if none provided
  const defaultProfiles = [
    {
      id: 1,
      name: "Principal Abhaykumar Salunkhe",
      title: "Chairman Honourable",
      photo: "/chairman.jpg",
    },
    {
      id: 2,
      name: "Principal Sau Shubhangi Gawade",
      title: "Secretary Honourable",
      photo: "/secretary.jpg",
    },
    {
      id: 3,
      name: "Captain Dr. Mahesh Gaikwad",
      title: "In Charge Principal",
      photo: "/principal.jpg",
    },
  ];

  const displayProfiles = profiles.length > 0 ? profiles : defaultProfiles;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white px-4 py-3 flex-shrink-0">
        <div className="flex items-center space-x-2.5">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
          </svg>
          <h3 className="text-sm font-bold tracking-wide">KEY PERSONNEL</h3>
        </div>
      </div>

      {/* Profile Cards Grid */}
      <div className="p-2 sm:p-3 md:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          {displayProfiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative w-full bg-gray-50 flex items-center justify-center p-3 sm:p-4 flex-shrink-0">
                <div className="relative w-full max-w-[100px] sm:max-w-[120px] md:max-w-[140px] lg:max-w-[160px] aspect-square bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">

                  {profile.photo && !imageErrors[profile.id] ? (
                    <Image
                      src={profile.photo}
                      alt={profile.name}
                      fill
                      sizes="(max-width: 768px) 120px, 160px"
                      className="object-cover object-top"
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [profile.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0097B2] to-[#007A9B] flex items-center justify-center">
                      <svg
                        className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
                <div className="text-center mb-3 sm:mb-4">
                  <h4 className="text-xs sm:text-sm md:text-base font-bold text-gray-900 mb-1.5 sm:mb-2 line-clamp-2 leading-tight">
                    {profile.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-[#0097B2] font-semibold">
                    {profile.title}
                  </p>
                </div>


              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
