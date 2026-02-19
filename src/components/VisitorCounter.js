"use client";

import { useEffect, useState } from "react";

export default function VisitorCounter() {
  const [count, setCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const updateVisitorCount = async () => {
      try {
        // सुरुवात 1227 पासून
        let currentCount = parseInt(localStorage.getItem("visitorCount") || "1227", 10);
        currentCount += 1;

        // Save updated count
        localStorage.setItem("visitorCount", currentCount.toString());
        localStorage.setItem("lastVisitDate", new Date().toISOString());

        setCount(currentCount);
      } catch (error) {
        console.error("Error updating visitor count:", error);
        setCount(parseInt(localStorage.getItem("visitorCount") || "1227", 10));
      } finally {
        setLoading(false);
      }
    };

    updateVisitorCount();
  }, []);

  // Format number to 8 digits with leading zeros
  const formatNumber = (num) => {
    if (num === null) return "00000000";
    return num.toString().padStart(8, "0");
  };

  const countString = formatNumber(count);
  const digits = countString.split("");

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
          Visitors
        </h3>
        <span className="text-[10px] sm:text-xs text-white/60">
          Updated on refresh
        </span>
      </div>

      <div className="bg-white rounded-lg p-2 sm:p-3 shadow-lg border border-gray-200">
        {loading ? (
          <div className="flex items-center justify-center">
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div
                  key={i}
                  className="w-8 h-12 bg-gray-200 rounded-md animate-pulse"
                ></div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-1 sm:gap-1.5">
            {digits.map((digit, index) => (
              <div
                key={index}
                className="relative w-8 h-12 sm:w-10 sm:h-14 rounded-md shadow-md flex items-center justify-center overflow-hidden group hover:scale-105 transition-all duration-300 cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, #0097B2 0%, #234E70 100%)`,
                  boxShadow:
                    "0 3px 5px -1px rgba(0,0,0,0.3), 0 1px 3px -1px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,174,80,0.3)"
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#FFAE50]/30 to-transparent pointer-events-none group-hover:from-[#FFAE50]/50 transition-all duration-300"></div>
                <div className="absolute inset-0 bg-[#FFAE50]/0 group-hover:bg-[#FFAE50]/20 rounded-md transition-all duration-300 pointer-events-none"></div>
                <span className="relative text-white text-lg sm:text-xl font-bold drop-shadow-md z-10 group-hover:text-[#FFAE50] transition-colors duration-300">
                  {digit}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
