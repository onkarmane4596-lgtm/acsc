/* eslint-disable @next/next/no-img-element */
"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import ScrollAnimation from "@/components/ScrollAnimation";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import { useEffect, useState } from "react";

// Gallery categories (module-level so they are stable)
const categories = [
  {
    id: "All",
    name: "All Photos",
    icon:
      "M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z",
  },
  {
    id: "Campus",
    name: "Campus Life",
    icon:
      "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  },
  {
    id: "Events",
    name: "Events & Celebrations",
    icon:
      "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "Sports",
    name: "Sports",
    icon:
      "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    id: "Academics",
    name: "Academics",
    icon:
      "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    id: "Cultural",
    name: "Cultural Activities",
    icon:
      "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2zM9 10l12-3",
  },
  {
    id: "Awards",
    name: "Awards & Achievements",
    icon:
      "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
  },
];

// Default gallery data (also module-level)
const defaultGalleryData = [
  // Campus Life
  {
    id: 1,
    category: "Campus",
    title: "College Main Building",
    image: "/gallery/campus1.jpg",
    date: "2024",
  },
  {
    id: 2,
    category: "Campus",
    title: "College Entrance",
    image: "/gallery/campus2.jpg",
    date: "2024",
  },
  {
    id: 3,
    category: "Campus",
    title: "Library",
    image: "/gallery/campus3.jpg",
    date: "2024",
  },
  {
    id: 4,
    category: "Campus",
    title: "Science Laboratory",
    image: "/gallery/campus4.jpg",
    date: "2024",
  },
  {
    id: 5,
    category: "Campus",
    title: "Computer Lab",
    image: "/gallery/campus5.jpg",
    date: "2024",
  },
  {
    id: 6,
    category: "Campus",
    title: "College Garden",
    image: "/gallery/campus6.jpg",
    date: "2024",
  },

  // Events & Celebrations
  {
    id: 7,
    category: "Events",
    title: "Annual Day Celebration",
    image: "/gallery/event1.jpg",
    date: "2024",
  },
  {
    id: 8,
    category: "Events",
    title: "Independence Day",
    image: "/gallery/event2.jpg",
    date: "2024",
  },
  {
    id: 9,
    category: "Events",
    title: "Republic Day",
    image: "/gallery/event3.jpg",
    date: "2024",
  },
  {
    id: 10,
    category: "Events",
    title: "College Foundation Day",
    image: "/gallery/event4.jpg",
    date: "2024",
  },
  {
    id: 11,
    category: "Events",
    title: "Freshers Party",
    image: "/gallery/event5.jpg",
    date: "2024",
  },
  {
    id: 12,
    category: "Events",
    title: "Farewell Ceremony",
    image: "/gallery/event6.jpg",
    date: "2024",
  },

  // Sports
  {
    id: 13,
    category: "Sports",
    title: "Annual Sports Day",
    image: "/gallery/sports1.jpg",
    date: "2024",
  },
  {
    id: 14,
    category: "Sports",
    title: "Cricket Match",
    image: "/gallery/sports2.jpg",
    date: "2024",
  },
  {
    id: 15,
    category: "Sports",
    title: "Basketball Tournament",
    image: "/gallery/sports3.jpg",
    date: "2024",
  },
  {
    id: 16,
    category: "Sports",
    title: "Athletics Competition",
    image: "/gallery/sports4.jpg",
    date: "2024",
  },
  {
    id: 17,
    category: "Sports",
    title: "Volleyball Match",
    image: "/gallery/sports5.jpg",
    date: "2024",
  },
  {
    id: 18,
    category: "Sports",
    title: "Sports Winners",
    image: "/gallery/sports6.jpg",
    date: "2024",
  },

  // Academics
  {
    id: 19,
    category: "Academics",
    title: "Seminar Session",
    image: "/gallery/academic1.jpg",
    date: "2024",
  },
  {
    id: 20,
    category: "Academics",
    title: "Guest Lecture",
    image: "/gallery/academic2.jpg",
    date: "2024",
  },
  {
    id: 21,
    category: "Academics",
    title: "Workshop",
    image: "/gallery/academic3.jpg",
    date: "2024",
  },
  {
    id: 22,
    category: "Academics",
    title: "Science Exhibition",
    image: "/gallery/academic4.jpg",
    date: "2024",
  },
  {
    id: 23,
    category: "Academics",
    title: "Project Presentation",
    image: "/gallery/academic5.jpg",
    date: "2024",
  },
  {
    id: 24,
    category: "Academics",
    title: "Lab Session",
    image: "/gallery/academic6.jpg",
    date: "2024",
  },

  // Cultural Activities
  {
    id: 25,
    category: "Cultural",
    title: "Cultural Fest",
    image: "/gallery/cultural1.jpg",
    date: "2024",
  },
  {
    id: 26,
    category: "Cultural",
    title: "Dance Performance",
    image: "/gallery/cultural2.jpg",
    date: "2024",
  },
  {
    id: 27,
    category: "Cultural",
    title: "Music Concert",
    image: "/gallery/cultural3.jpg",
    date: "2024",
  },
  {
    id: 28,
    category: "Cultural",
    title: "Drama Show",
    image: "/gallery/cultural4.jpg",
    date: "2024",
  },
  {
    id: 29,
    category: "Cultural",
    title: "Art Exhibition",
    image: "/gallery/cultural5.jpg",
    date: "2024",
  },
  {
    id: 30,
    category: "Cultural",
    title: "Rangoli Competition",
    image: "/gallery/cultural6.jpg",
    date: "2024",
  },

  // Awards & Achievements
  {
    id: 31,
    category: "Awards",
    title: "Award Ceremony",
    image: "/gallery/award1.jpg",
    date: "2024",
  },
  {
    id: 32,
    category: "Awards",
    title: "Student Achievements",
    image: "/gallery/award2.jpg",
    date: "2024",
  },
  {
    id: 33,
    category: "Awards",
    title: "Faculty Recognition",
    image: "/gallery/award3.jpg",
    date: "2024",
  },
  {
    id: 34,
    category: "Awards",
    title: "NAAC Accreditation",
    image: "/gallery/award4.jpg",
    date: "2024",
  },
  {
    id: 35,
    category: "Awards",
    title: "Merit Certificate",
    image: "/gallery/award5.jpg",
    date: "2024",
  },
  {
    id: 36,
    category: "Awards",
    title: "Excellence Award",
    image: "/gallery/award6.jpg",
    date: "2024",
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryData, setGalleryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGalleryData = async () => {
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/gallery');
        // const data = await response.json();
        // setGalleryData(data);

        setGalleryData(defaultGalleryData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching gallery data:", error);
        setGalleryData(defaultGalleryData);
        setLoading(false);
      }
    };

    fetchGalleryData();
  }, []);

  const filteredImages =
    selectedCategory === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    if (selectedImage) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  const navigateImage = (direction) => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex(
      (img) => img.id === selectedImage.id
    );
    if (currentIndex === -1) return;

    let newIndex;
    if (direction === "next") {
      newIndex = (currentIndex + 1) % filteredImages.length;
    } else {
      newIndex =
        currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    }
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Global Header */}
      <Topbar />
      <Header />
      <Navbar />

      {/* Title bar */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">
              GALLERY
            </h1>
          </div>
          {/* Back to Home Quick Navigation */}
          <div className="mt-3 flex justify-center">
            <Link
              href="/#quick-navigation"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Back to Home Quick Navigation"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M10 19l-7-7 7-7v4h8v6h-8v4z" />
              </svg>
              <span>Back to Quick Navigation</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          {/* Category Filter */}
          <ScrollAnimation direction="fadeUp" delay={100} duration={800}>
            <div className="mb-8">
              <div className="flex flex-wrap gap-3 justify-center">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      selectedCategory === category.id
                        ? "bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white shadow-lg scale-105"
                        : "bg-white text-[#234E70] border-2 border-[#0097B2] hover:bg-[#0097B2]/10 hover:scale-105"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={category.icon}
                      />
                    </svg>
                    <span className="text-sm sm:text-base">
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </ScrollAnimation>

          {/* Gallery Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-20">
              <svg
                className="w-16 h-16 mx-auto text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-gray-600 text-lg">
                No images found in this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredImages.map((item, index) => (
                <ScrollAnimation
                  key={item.id}
                  direction="fadeUp"
                  delay={100 + (index % 8) * 50}
                  duration={600}
                >
                  <div
                    onClick={() => setSelectedImage(item)}
                    className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#E6F3FF] to-[#F0F7FF]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.style.display = "none";
                          if (e.target.nextSibling) {
                            e.target.nextSibling.style.display = "flex";
                          }
                        }}
                        loading="lazy"
                      />
                      {/* Fallback for missing images */}
                      <div className="hidden w-full h-full items-center justify-center text-gray-400">
                        <div className="text-center p-4">
                          <svg
                            className="w-12 h-12 mx-auto mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <p className="text-sm">{item.title}</p>
                        </div>
                      </div>

                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                          <h3 className="text-sm sm:text-base font-bold mb-1">
                            {item.title}
                          </h3>
                          <p className="text-xs text-white/80">{item.date}</p>
                        </div>
                      </div>

                      {/* View Icon on Hover */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                          <svg
                            className="w-6 h-6 text-[#0097B2]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          )}

          {/* Image Count */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              Showing{" "}
              <span className="font-semibold text-[#0097B2]">
                {filteredImages.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#234E70]">
                {galleryData.length}
              </span>{" "}
              photos
            </p>
          </div>
        </div>
      </main>

      {/* Image Modal/Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-[#FFAE50] transition-colors z-10 bg-black/50 rounded-full p-2"
            aria-label="Close modal"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Navigation Buttons */}
          {filteredImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage("prev");
                }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-[#FFAE50] transition-colors z-10 bg-black/50 rounded-full p-3"
                aria-label="Previous image"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage("next");
                }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-[#FFAE50] transition-colors z-10 bg-black/50 rounded-full p-3"
                aria-label="Next image"
              >
                <svg
                  className="w-6 h-6"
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
              </button>
            </>
          )}

          {/* Image Container */}
          <div
            className="max-w-6xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
              onError={(e) => {
                e.target.style.display = "none";
                if (e.target.nextSibling) {
                  e.target.nextSibling.style.display = "flex";
                }
              }}
            />
            {/* Fallback */}
            <div className="hidden w-full h-96 items-center justify-center text-white bg-gray-800 rounded-lg">
              <div className="text-center p-4">
                <svg
                  className="w-16 h-16 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-lg">{selectedImage.title}</p>
              </div>
            </div>

            {/* Image Info */}
            <div className="mt-4 text-center text-white">
              <h3 className="text-xl font-bold mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-sm text-gray-300">{selectedImage.date}</p>
              <p className="text-sm text-gray-400 mt-1">
                {selectedImage.category}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
