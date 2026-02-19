"use client";

import { useState, useEffect } from 'react';
import Notices from './Notices';
import Announcements from './Announcements';
import UpcomingEvents from './UpcomingEvents';

export default function MainContentSection({
  notices = [],
  announcements = [],
  events = []
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className={`w-full py-6 sm:py-8 md:py-10 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      {/* Three-Column Grid Layout - Equal Height Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

        {/* Notices Card */}
        <div className="relative h-[350px] sm:h-[400px] md:h-[420px] lg:h-[460px]">
          {/* Faint Gradient Divider - Left */}
          <div className="absolute -left-3 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#B9965B] to-transparent opacity-30 hidden lg:block"></div>

          <div className={`h-full transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '100ms' }}>
            <Notices notices={notices} />
          </div>
        </div>

        {/* Announcements Card */}
        <div className="relative h-[350px] sm:h-[400px] md:h-[420px] lg:h-[460px]">
          {/* Faint Gradient Dividers - Left and Right */}
          <div className="absolute -left-3 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#B9965B] to-transparent opacity-30 hidden lg:block"></div>
          <div className="absolute -right-3 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#B9965B] to-transparent opacity-30 hidden lg:block"></div>

          <div className={`h-full transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '200ms' }}>
            <Announcements announcements={announcements} />
          </div>
        </div>

        {/* Upcoming Events Card */}
        <div className="relative h-[350px] sm:h-[400px] md:h-[420px] lg:h-[460px]">
          {/* Faint Gradient Divider - Right */}
          <div className="absolute -right-3 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#B9965B] to-transparent opacity-30 hidden lg:block"></div>

          <div className={`h-full transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '300ms' }}>
            <UpcomingEvents events={events} />
          </div>
        </div>

      </div>
    </section>
  );
}
