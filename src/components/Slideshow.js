"use client";

import Image from "next/image";
import { useEffect, useState } from 'react';

export default function Slideshow({ slides = [] }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  const [slidesData, setSlidesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSlides() {
      try {
        console.log("Fetching slides from: /api/slides");
        const res = await fetch("/api/slides", { cache: 'no-store' });
        if (!res.ok) {
          const errorText = await res.text();
          console.error(`Failed to fetch slides: ${res.status} ${res.statusText} - ${errorText}`);
          setLoading(false);
          return;
        }
        const result = await res.json();
        if (result.success && Array.isArray(result.data)) {
          const mappedSlides = result.data.map(slide => ({
            id: slide?.id,
            image: slide?.image_path || "",
            title: slide?.title || "Untitled",
            description: slide?.description || "",
            author: slide?.author || "Admin"
          }));

          if (mappedSlides.length > 0) {
            setSlidesData(mappedSlides);
          }
        }
      } catch (error) {
        console.error("Failed to fetch slides:", error);
      } finally {
        setLoading(false);
      }
    }

    // If props slides provided, use them. Otherwise fetch.
    if (slides && slides.length > 0) {
      setSlidesData(slides);
      setLoading(false);
    } else {
      fetchSlides();
    }
  }, [slides]);

  // Use fetched slides, or default if fetch failed/empty (optional, or just show empty/loading)
  // For now, let's fallback to default ONLY if we want to ensure something always shows.
  // But usually if dynamic, we show what's in DB. The user provided DB has data.
  // Let's use a simple fallback array if both are empty to avoid breakage during transition
  const defaultSlides = [
    {
      id: 1,
      image: "/slider/1.jpg",
      title: "College Campus Entrance",
      description: "Welcome to our beautiful campus entrance"
    }
  ];

  // Logic: Prop slides > API slides > default slides
  const displaySlides = slides && slides.length > 0
    ? slides
    : (slidesData.length > 0 ? slidesData : defaultSlides);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % displaySlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [displaySlides.length, isPlaying]);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % displaySlides.length);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? displaySlides.length - 1 : currentSlide - 1);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] overflow-hidden shadow-2xl rounded-xl border border-gray-200 bg-white"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides Container */}
      <div className="relative w-full h-full">
        {displaySlides.map((slide, index) => {
          const hasImage = slide.image && !imageErrors[slide.id];
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
            >
              {/* Image Layer */}
              <div className="w-full h-full relative">
                {hasImage ? (
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={index === 0}     // 👈 first slide is priority
                    sizes="100vw"
                    className="object-cover"
                    onError={() => handleImageError(slide.id)}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#234E70] via-[#0097B2] to-[#B6862C] flex items-center justify-center text-white text-center p-8">
                    <div className="max-w-md">
                      <div className="text-4xl mb-4">🏛️</div>
                      <div className="text-2xl font-bold mb-2">{slide.title}</div>
                      <div className="text-sm opacity-90">{slide.description}</div>
                    </div>
                  </div>
                )}

                {/* White Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/60 via-white/30 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/80 via-white/40 to-transparent pointer-events-none"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#234E70]/90 to-[#0097B2]/90 hover:from-[#FFAE50] hover:to-[#B6862C] text-white p-2 sm:p-3 md:p-4 rounded-full z-20 shadow-lg"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#234E70]/90 to-[#0097B2]/90 hover:from-[#FFAE50] hover:to-[#B6862C] text-white p-2 sm:p-3 md:p-4 rounded-full z-20 shadow-lg"
      >
        ›
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {displaySlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${index === currentSlide
              ? 'bg-gradient-to-r from-[#FFAE50] to-[#B6862C] scale-125'
              : 'bg-white/60 hover:bg-white/80'
              }`}
          />
        ))}
      </div>

    </section>
  );
}
