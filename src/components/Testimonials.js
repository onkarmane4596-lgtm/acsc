"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollAnimation from './ScrollAnimation';

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef(null);
  const parentRef = useRef(null);
  const [imageErrors, setImageErrors] = useState({});
  const [containerWidth, setContainerWidth] = useState(0);
  const isPausedRef = useRef(false);
  const isInitializedRef = useRef(false);

  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const defaultTestimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "B.Sc. Computer Science, Class of 2023",
      image: "/testimonial1.jpg",
      rating: 5,
      quote: "ACSC has been a transformative journey for me. The faculty's dedication and the state-of-the-art facilities helped me excel in my studies.",
      highlight: "Excellent faculty and infrastructure",
    }
  ];

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch("/api/admin/testimonials", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch testimonials");
        }

        const result = await res.json();

        if (result.success && Array.isArray(result.data)) {
          const mapped = result.data.map((item) => ({
            id: item.id,
            name: item.name,
            role: item.designation,
            quote: item.message,
            image: item.image_url,
            rating: 5, // Default rating as it's not in the schema provided
            highlight: "Student Success", // Default highlight
          }));
          setTestimonials(mapped);
        } else {
          setTestimonials([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load testimonials");
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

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
    if (displayTestimonials.length <= 1 || !containerWidth) return;

    if (!isInitializedRef.current) {
      setScrollPosition(0);
      isInitializedRef.current = true;
    }

    const scrollSpeed = 0.6; // Slightly slower for readability
    let animationFrame;

    const animate = () => {
      if (!isPausedRef.current) {
        setScrollPosition((prev) => {
          // Adjust card width based on screen size
          let cardWidth;
          if (containerWidth < 640) cardWidth = containerWidth * 0.85; // Mobile: 85vw
          else if (containerWidth < 768) cardWidth = containerWidth * 0.45; // Sm: 45vw
          else cardWidth = 380; // Default width

          const gap = 24; // gap-6
          const itemWidthWithGap = cardWidth + gap;
          const totalWidth = itemWidthWithGap * displayTestimonials.length;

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
  }, [testimonials.length, containerWidth]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-3 h-3 ${index < rating ? 'text-[#FFAE50]' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const displayTestimonials = testimonials.length > 0 ? testimonials : (loading ? [] : defaultTestimonials);
  const duplicatedTestimonials = displayTestimonials.length > 1 ? [...displayTestimonials, ...displayTestimonials] : displayTestimonials;

  return (
    <section className="relative w-full py-6 sm:py-8 md:py-10 bg-white overflow-hidden">
      {/* Subtle Static Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FCDB]/10 via-[#FFFBC4]/5 to-[#E6F3FF]/10"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollAnimation direction="fadeUp" delay={100} duration={800}>
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <div className="inline-flex items-center space-x-3 mb-4">
              <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-[#0097B2] to-[#FFAE50] rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#234E70]">
                What Our Students Say
              </h2>
              <div className="h-1 w-12 sm:w-16 bg-gradient-to-l from-[#0097B2] to-[#FFAE50] rounded-full"></div>
            </div>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto italic">
              "Hear from our alumni and students about their transformative journey at ACSC"
            </p>
          </div>
        </ScrollAnimation>

        {/* Horizontal Marquee Testimonials */}
        <div
          ref={parentRef}
          className="relative overflow-hidden py-4 sm:py-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Fade Effects on Sides */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          {loading ? (
            <div className="flex items-center justify-center h-[300px]">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-[300px] text-red-500 font-semibold uppercase tracking-wider">
              {error}
            </div>
          ) : (
            <div ref={containerRef} className="flex overflow-hidden h-full">
              <div
                className="flex gap-6 will-change-transform py-4"
                style={{
                  transform: `translateX(-${scrollPosition}px)`,
                  transition: "none",
                }}
              >
                {duplicatedTestimonials.map((testimonial, index) => (
                  <div
                    key={`${testimonial.id}-${index}`}
                    className="flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-[380px] h-full"
                  >
                    <div className="relative group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 flex flex-col h-[320px] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-[#0097B2]/30">
                      {/* Quote Icon */}
                      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                        <svg className="w-16 h-16 text-[#0097B2]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                      </div>

                      {/* Rating Stars */}
                      <div className="flex items-center space-x-1 mb-5">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Testimonial Quote */}
                      <div className="flex-1 mb-6 overflow-hidden">
                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed italic line-clamp-4 font-medium">
                          {`“${testimonial.quote}”`}
                        </p>
                      </div>

                      {/* Author Info */}
                      <div className="flex items-center space-x-4 pt-5 border-t border-gray-100">
                        {/* Profile Image / Initial Badge */}
                        <div className="relative flex-shrink-0">
                          {testimonial.image ? (
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#0097B2]/20 shadow-inner">
                              <Image
                                src={testimonial.image}
                                alt={testimonial.name}
                                width={56}
                                height={56}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0097B2] to-[#234E70] flex items-center justify-center text-white font-black text-xl shadow-lg ring-2 ring-white">
                              {testimonial.name.charAt(0)}
                            </div>
                          )}
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#FFAE50] rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>

                        {/* Name and Role */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-base font-bold text-[#234E70] truncate group-hover:text-[#0097B2] transition-colors duration-300">
                            {testimonial.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#0097B2] font-semibold truncate tracking-tight">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Decorative Element */}
        <ScrollAnimation direction="fade" delay={700} duration={800}>
          <div className="mt-8 flex justify-center items-center space-x-3">
            <div className="w-2.5 h-2.5 bg-[#0097B2] rounded-full shadow-sm animate-pulse"></div>
            <div className="w-24 sm:w-40 h-1 bg-gradient-to-r from-[#0097B2] via-[#FFAE50] to-[#0097B2] rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-[#FFAE50] rounded-full shadow-sm animate-pulse"></div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
