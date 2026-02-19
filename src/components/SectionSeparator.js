"use client";

export default function SectionSeparator({ variant = 'default' }) {
  return (
    <div className="relative w-full pt-4 sm:pt-5 md:pt-6 lg:pt-8 pb-4 sm:pb-5 md:pb-6 lg:pb-8 flex items-center justify-center">
      {/* Main gradient line */}
      <div className="relative w-full max-w-4xl mx-auto">
        {/* Subtle gradient line */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#0097B2] to-transparent opacity-60"></div>
        
        {/* Central accent dot */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-[#FFAE50] rounded-full shadow-sm"></div>
        </div>
        
        {/* Subtle glow effect */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#FFAE50] rounded-full opacity-20 blur-sm"></div>
      </div>
    </div>
  );
}
