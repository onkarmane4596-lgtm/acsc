"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function RecentActivitiesStacked({ activities = [] }) {
  const [topCurrentIndex, setTopCurrentIndex] = useState(0);
  const [bottomCurrentIndex, setBottomCurrentIndex] = useState(0);
  const [topIsPaused, setTopIsPaused] = useState(false);
  const [bottomIsPaused, setBottomIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const topContainerRef = useRef(null);
  const bottomContainerRef = useRef(null);

  // Default activities if none provided from backend
  const defaultActivities = [
    {
      id: 1,
      title: "Annual Sports Day Celebration",
      description:
        "Students participated enthusiastically in various sports events including athletics, cricket, and basketball competitions.",
      image:
        "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&h=800&fit=crop&q=80",
      icon: "🏃",
      color: "from-[#0097B2] to-[#234E70]",
      date: "2024-12-15",
    },
    {
      id: 2,
      title: "Science Exhibition 2024",
      description:
        "Innovative science projects and models displayed by students showcasing their creativity and scientific knowledge.",
      image:
        "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&h=800&fit=crop&q=80",
      icon: "🔬",
      color: "from-[#FFAE50] to-[#B6862C]",
      date: "2024-12-10",
    },
    {
      id: 3,
      title: "Cultural Fest 'Rangoli 2024'",
      description:
        "A vibrant celebration of culture with music, dance, drama, and art performances by talented students.",
      image:
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&h=800&fit=crop&q=80",
      icon: "🎭",
      color: "from-[#0097B2] to-[#234E70]",
      date: "2024-12-05",
    },
    {
      id: 4,
      title: "Guest Lecture Series",
      description:
        "Eminent speakers from industry and academia shared insights on career development and academic excellence.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=800&fit=crop&q=80",
      icon: "🎤",
      color: "from-[#FFAE50] to-[#B6862C]",
      date: "2024-11-28",
    },
    {
      id: 5,
      title: "Tree Plantation Drive",
      description:
        "Students and faculty came together to plant saplings, promoting environmental awareness and sustainability.",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=800&fit=crop&q=80",
      icon: "🌳",
      color: "from-[#0097B2] to-[#234E70]",
      date: "2024-11-20",
    },
    {
      id: 6,
      title: "Blood Donation Camp",
      description:
        "A successful blood donation camp organized in collaboration with local hospitals, saving lives through community service.",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop&q=80",
      icon: "🩸",
      color: "from-[#FFAE50] to-[#B6862C]",
      date: "2024-11-15",
    },
  ];

  const displayActivities =
    activities.length > 0 ? activities : defaultActivities;

  // Split activities into two groups for top and bottom carousels
  const topActivities = displayActivities.slice(
    0,
    Math.ceil(displayActivities.length / 2)
  );
  const bottomActivities = displayActivities.slice(
    Math.ceil(displayActivities.length / 2)
  );

  // Auto-slide functionality for top carousel
  useEffect(() => {
    if (topIsPaused || topActivities.length <= 1) return;

    const interval = setInterval(() => {
      setTopCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        if (nextIndex >= topActivities.length) {
          return 0;
        }
        return nextIndex;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [topIsPaused, topActivities.length]);

  // Auto-slide functionality for bottom carousel
  useEffect(() => {
    if (bottomIsPaused || bottomActivities.length <= 1) return;

    const interval = setInterval(() => {
      setBottomCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        if (nextIndex >= bottomActivities.length) {
          return 0;
        }
        return nextIndex;
      });
    }, 4500); // Slightly different timing to avoid sync

    return () => clearInterval(interval);
  }, [bottomIsPaused, bottomActivities.length]);

  const handleTopPrevious = () => {
    setTopCurrentIndex((prev) =>
      prev === 0 ? topActivities.length - 1 : prev - 1
    );
    setTopIsPaused(true);
    setTimeout(() => setTopIsPaused(false), 5000);
  };

  const handleTopNext = () => {
    setTopCurrentIndex((prev) =>
      prev === topActivities.length - 1 ? 0 : prev + 1
    );
    setTopIsPaused(true);
    setTimeout(() => setTopIsPaused(false), 5000);
  };

  const handleBottomPrevious = () => {
    setBottomCurrentIndex((prev) =>
      prev === 0 ? bottomActivities.length - 1 : prev - 1
    );
    setBottomIsPaused(true);
    setTimeout(() => setBottomIsPaused(false), 5000);
  };

  const handleBottomNext = () => {
    setBottomCurrentIndex((prev) =>
      prev === bottomActivities.length - 1 ? 0 : prev + 1
    );
    setBottomIsPaused(true);
    setTimeout(() => setBottomIsPaused(false), 5000);
  };

  const handleImageError = (activityId) => {
    setImageErrors((prev) => ({ ...prev, [activityId]: true }));
  };

  const shouldShowImage = (activity) => {
    return (
      activity.image &&
      !imageErrors[activity.id] &&
      activity.image.trim() !== ""
    );
  };

  const renderCarousel = (
    activitiesList,
    currentIndex,
    containerRef,
    _isPaused,
    handlePrevious,
    handleNext,
    isTop
  ) => {
    return (
      <div className="relative h-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
        {/* Scrollable Content */}
        <div
          ref={containerRef}
          className="flex h-full transition-transform duration-500 ease-in-out"
          onMouseEnter={() =>
            isTop ? setTopIsPaused(true) : setBottomIsPaused(true)
          }
          onMouseLeave={() =>
            isTop ? setTopIsPaused(false) : setBottomIsPaused(false)
          }
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            width: `${activitiesList.length * 100}%`,
          }}
        >
          {activitiesList.map((activity, index) => {
            const showImage = shouldShowImage(activity);
            const activityId = activity.id || index;

            return (
              <div
                key={activityId}
                className="flex-shrink-0 w-full h-full"
                style={{ width: `${100 / activitiesList.length}%` }}
              >
                <div className="relative w-full h-full overflow-hidden">
                  {/* Background Image */}
                  {showImage && (
                    <Image
                      src={activity.image}
                      alt={activity.title || `Activity ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      onError={() => handleImageError(activityId)}
                    />
                  )}

                  {/* Fallback Gradient Background with Icon */}
                  {!showImage && (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${activity.color || "from-[#0097B2] to-[#234E70]"
                        } flex items-center justify-center`}
                    >
                      <div className="text-center relative z-10">
                        <div className="text-5xl sm:text-6xl md:text-7xl opacity-90">
                          {activity.icon || "📅"}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black/5"></div>
                    </div>
                  )}

                  {/* Dark Overlay Gradient for Title Visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>

                  {/* Title Overlay - Always visible at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-20">
                    <h4 className="text-white text-sm sm:text-base md:text-lg font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,1)] line-clamp-2">
                      {activity.title || `Activity ${index + 1}`}
                    </h4>
                    <p className="text-white text-xs sm:text-sm mt-1 line-clamp-1 opacity-90">
                      {activity.description || "No description available."}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        {activitiesList.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0097B2] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30 backdrop-blur-sm"
              aria-label="Previous activity"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0097B2] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30 backdrop-blur-sm"
              aria-label="Next activity"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col">
      {/* Header with Title and View All Button */}
      <div className="bg-white p-3 sm:p-4 flex-shrink-0 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-base sm:text-lg font-bold text-[#234E70] uppercase tracking-wide">
            Recent Activities
          </h3>
          <Link
            href="/activities"
            className="inline-flex items-center space-x-1 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white px-3 py-1.5 rounded text-xs font-semibold transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <span>VIEW ALL</span>
            <svg
              className="w-3 h-3"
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
        {/* Blue Underline */}
        <div className="h-1 bg-gradient-to-r from-[#0097B2] to-[#234E70] rounded-full"></div>
      </div>

      {/* Stacked Carousels Container */}
      <div className="flex-1 flex flex-col gap-3 sm:gap-3 p-3 sm:p-4 min-h-0">
        {/* Top Carousel */}
        <div className="flex-1 min-h-0">
          {renderCarousel(
            topActivities,
            topCurrentIndex,
            topContainerRef,
            topIsPaused,
            handleTopPrevious,
            handleTopNext,
            true
          )}
        </div>

        {/* Bottom Carousel */}
        <div className="flex-1 min-h-0">
          {renderCarousel(
            bottomActivities,
            bottomCurrentIndex,
            bottomContainerRef,
            bottomIsPaused,
            handleBottomPrevious,
            handleBottomNext,
            false
          )}
        </div>
      </div>
    </div>
  );
}
