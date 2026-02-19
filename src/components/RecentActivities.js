"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function RecentActivities() {
  const [isPaused, setIsPaused] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef(null);
  const parentRef = useRef(null);
  const [imageErrors, setImageErrors] = useState({});
  const [containerWidth, setContainerWidth] = useState(0);
  const isPausedRef = useRef(false);
  const isInitializedRef = useRef(false);

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch("/api/admin/activities", {
          next: { revalidate: 60 },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch activities");
        }

        const result = await res.json();

        if (result.success && Array.isArray(result.data)) {
          const mapped = result.data.map((item) => ({
            id: item.id,
            title: item.name || "Untitled Activity",
            image: item.photo_url || "",
            date: item.activity_date
              ? new Date(item.activity_date).toLocaleDateString("en-CA")
              : "N/A",
          }));

          setActivities(mapped);
        } else {
          setActivities([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load activities");
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  // Update container width for proper card sizing
  useEffect(() => {
    const updateWidth = () => {
      if (parentRef.current) {
        // Show 2 cards on md, 1 on mobile? 
        // WeAreInNews shows 1 card at a time.
        // The user said "scrolling effect like we are news and space between to activies are same"
        // Let's make it show 1 card like WeAreInNews but centered.
        setContainerWidth(parentRef.current.clientWidth);
      }
    };

    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    if (parentRef.current) {
      resizeObserver.observe(parentRef.current);
    }

    const handleResize = () => updateWidth();
    window.addEventListener("resize", handleResize);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Update ref when paused state changes
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Marquee auto-scrolling animation
  useEffect(() => {
    if (activities.length <= 1 || !containerWidth) return;

    if (!isInitializedRef.current) {
      setScrollPosition(0);
      isInitializedRef.current = true;
    }

    const scrollSpeed = 0.8;
    let animationFrame;

    const animate = () => {
      if (!isPausedRef.current) {
        setScrollPosition((prev) => {
          const itemWidthWithGap = 350 + 12; // 350px card + 12px gap
          const totalWidth = itemWidthWithGap * activities.length;
          if (prev >= totalWidth) {
            return 0; // reset for perfect infinite loop
          }
          return prev + scrollSpeed;
        });
      }
      animationFrame = requestAnimationFrame(animate);
    };

    const startDelay = setTimeout(() => {
      if (!isPausedRef.current) {
        animationFrame = requestAnimationFrame(animate);
      }
    }, 300);

    return () => {
      clearTimeout(startDelay);
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [activities.length]); // removed containerWidth dependency

  const handleImageError = (id) =>
    setImageErrors((prev) => ({ ...prev, [id]: true }));

  const showImage = (item) =>
    item.image && !imageErrors[item.id] && item.image.trim() !== "";

  // Duplicate list for infinite loop - ensure enough content for wide screens
  const loopedList = activities.length > 1
    ? [...activities, ...activities, ...activities, ...activities]
    : activities;

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden h-full flex flex-col">
      {/* HEADER */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold uppercase text-[#234E70] tracking-wide">
            Recent Activities
          </h3>
          <Link
            href="/activities"
            className="bg-[#234E70] hover:bg-[#152D40] text-white px-3 py-1.5 rounded text-xs font-semibold transition-all shadow"
          >
            VIEW ALL
          </Link>
        </div>
      </div>

      {/* MARQUEE SLIDER */}
      <div
        ref={parentRef}
        className="relative flex-1 overflow-hidden py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {loading ? (
          <div className="flex items-center justify-center h-full min-h-[200px]">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#234E70]"></div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-full min-h-[200px] text-red-500">
            {error}
          </div>
        ) : activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-gray-400">
            <div className="text-5xl mb-2">📷</div>
            <p className="text-sm">No recent activities found</p>
          </div>
        ) : (
          <div ref={containerRef} className="flex overflow-hidden h-full">
            <div
              className="flex gap-3 will-change-transform"
              style={{
                transform: `translateX(-${scrollPosition}px)`,
                transition: "none",
              }}
            >
              {loopedList.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center"
                  style={{
                    width: "350px",
                    minWidth: "350px",
                  }}
                >
                  <div className="w-full flex flex-col max-w-[350px] p-1">
                    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                      {/* SQUARE IMAGE CONTAINER */}
                      <div
                        className="relative w-full overflow-hidden"
                        style={{ aspectRatio: "1 / 1" }}
                      >
                        {showImage(item) ? (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, 400px"
                            onError={() => handleImageError(item.id)}
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-[#0097B2] to-[#234E70] flex items-center justify-center text-white text-5xl">
                            📷
                          </div>
                        )}

                        {/* GRADIENT OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        {/* TITLE */}
                        <div className="absolute bottom-0 p-3 z-20">
                          <h4 className="text-white text-sm font-semibold drop-shadow-md line-clamp-2">
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      {/* DATE */}
                      <div className="p-3 bg-white">
                        <p className="text-xs text-gray-600 flex items-center gap-2">
                          <svg
                            className="w-4 h-4 text-[#234E70]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          {item.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SHADOW FADE EDGES */}
        {!loading && activities.length > 0 && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent"></div>
          </>
        )}
      </div>
    </div>
  );
}
