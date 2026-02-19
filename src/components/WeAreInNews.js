"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function WeAreInNews({ newsItems = [] }) {
  const [isPaused, setIsPaused] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef(null);
  const parentRef = useRef(null);
  const [imageErrors, setImageErrors] = useState({});
  const [containerWidth, setContainerWidth] = useState(0);
  const isPausedRef = useRef(false);
  const isInitializedRef = useRef(false);

  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);

  const defaultNews = [
    {
      id: 1,
      title: "College Achieves NAAC Grade 'A+' Accreditation",
      image: "/news/1.png",
      source: "Newspaper",
      date: "2024-12-20",
    }
  ];

  useEffect(() => {
    let isMounted = true;
    async function fetchNews() {
      if (!isMounted) return;
      try {
        console.log("Fetching news from: /api/newspapers");
        console.log("Fetching news from: /api/newspapers");
        const res = await fetch("/api/newspapers", { next: { revalidate: 60 } });
        if (!res.ok) {
          const errorText = await res.text();
          console.error(`Failed to fetch news: ${res.status} ${res.statusText} - ${errorText}`);
          return;
        }
        const result = await res.json();
        if (isMounted && result.success && Array.isArray(result.data)) {
          const mapped = result.data.map(item => ({
            id: item?.id,
            title: item?.title || "Untitled News",
            image: item?.file_path || "",
            source: item?.author || "Newspaper",
            date: item?.news_date ? new Date(item.news_date).toLocaleDateString('en-CA') : "N/A"
          }));
          setNewsData(mapped);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (newsItems && newsItems.length > 0) {
      setNewsData(newsItems);
      setLoading(false);
    } else if (newsData.length === 0 && loading) {
      fetchNews();
    }

    return () => { isMounted = false; };
  }, [newsItems, newsData.length, loading]);

  const displayNews = newsData.length > 0 ? newsData : (loading ? [] : defaultNews);

  // Duplicate list for infinite loop
  const loopedNews = displayNews.length > 1 ? [...displayNews, ...displayNews] : displayNews;

  // Update container width for proper card sizing
  useEffect(() => {
    const updateWidth = () => {
      if (parentRef.current) {
        setContainerWidth(parentRef.current.clientWidth);
      }
    };

    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    if (parentRef.current) {
      resizeObserver.observe(parentRef.current);
    }

    window.addEventListener("resize", updateWidth);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  // Update ref when paused state changes
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Marquee auto-scrolling animation - horizontal only, pauses on hover
  useEffect(() => {
    if (displayNews.length <= 1 || !containerWidth) return;

    // Only initialize once when containerWidth is first available
    if (!isInitializedRef.current) {
      setScrollPosition(0);
      isInitializedRef.current = true;
    }

    const scrollSpeed = 0.8;
    let animationFrame;

    const animate = () => {
      if (!isPausedRef.current) {
        setScrollPosition((prev) => {
          const itemWidthWithGap = containerWidth + 12; // 12px for gap-3
          const totalWidth = itemWidthWithGap * displayNews.length;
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
  }, [displayNews.length, containerWidth]);

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const showImage = (item) =>
    item.image && !imageErrors[item.id] && item.image.trim() !== "";

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col h-full min-h-[400px]">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#234E70] uppercase tracking-wide">
            We Are In News
          </h3>
          <Link
            href="/we-are-in-news"
            className="bg-[#234E70] hover:bg-[#152D40] text-white px-3 py-1.5 rounded text-xs font-semibold transition-all"
          >
            VIEW ALL
          </Link>
        </div>
      </div>

      {/* Marquee Slider - One card at a time, horizontal only */}
      <div
        ref={parentRef}
        className="relative flex-1 overflow-hidden py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#234E70]"></div>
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
              {loopedNews.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center"
                  style={{
                    width: `${containerWidth || 300}px`,
                    minWidth: `${containerWidth || 300}px`,
                  }}
                >
                  {/* CARD INSIDE MAIN CONTAINER */}
                  <div className="w-full flex flex-col max-w-[480px]">
                    <div className="relative w-full flex-shrink-0 rounded-xl border-2 border-gray-100 overflow-hidden shadow-md bg-white">
                      {/* Image container with proper aspect ratio */}
                      <div
                        className="relative w-full overflow-hidden border-2 border-gray-200 rounded-lg"
                        style={{ aspectRatio: "1.2 / 1" }}
                      >
                        {/* IMAGE */}
                        {showImage(item) ? (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-contain hover:scale-105 transition-transform duration-500"
                            onError={() => handleImageError(item.id)}
                          />
                        ) : (
                          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FFAE50] to-[#B6862C] flex items-center justify-center">
                            <div className="text-center text-white font-bold px-4">
                              <div className="text-5xl mb-2">📰</div>
                              <p className="uppercase text-sm">{item.source}</p>
                            </div>
                          </div>
                        )}

                        {/* Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4 z-10">
                          <h4 className="text-white text-sm sm:text-base font-semibold line-clamp-2">
                            {item.title}
                          </h4>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[10px] text-gray-300 uppercase letter-spacing-wider font-bold">
                              {item.source}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {item.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {displayNews.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <div className="text-5xl mb-2">📄</div>
            <p className="text-sm">No news items available</p>
          </div>
        )}
      </div>
    </div>
  );
}
