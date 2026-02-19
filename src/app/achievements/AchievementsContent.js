"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import ScrollAnimation from "@/components/ScrollAnimation";
import Topbar from "@/components/Topbar";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Default achievements data
// Expected backend data structure:
// {
//   id: number,
//   title: string,
//   description: string (full description),
//   shortDescription: string (shown on hover, optional - falls back to description),
//   image: string (image URL, optional),
//   icon: string (emoji or icon, optional),
//   color: string (Tailwind gradient classes, optional)
// }
const defaultAchievements = [
  {
    id: 1,
    title: "NAAC Grade 'A+' Accreditation",
    description:
      "Achieved NAAC Grade 'A+' with CGPA 3.42, reflecting our commitment to quality education and continuous improvement.",
    shortDescription:
      "NAAC Grade 'A+' with CGPA 3.42 - Excellence in quality education and continuous improvement.",
    image: null,
    icon: "🏆",
    color: "from-[#0097B2] to-[#234E70]",
  },
  {
    id: 2,
    title: "Academic Excellence",
    description:
      "Consistently high academic performance with excellent results in university examinations and competitive exams.",
    shortDescription:
      "Outstanding academic results in university examinations and competitive exams.",
    image: null,
    icon: "⭐",
    color: "from-[#FFAE50] to-[#B6862C]",
  },
  {
    id: 3,
    title: "Placement Success",
    description:
      "Strong placement record with 95% success rate in student placement drives, connecting students with leading organizations.",
    shortDescription:
      "95% placement success rate connecting students with leading organizations.",
    image: null,
    icon: "👥",
    color: "from-[#0097B2] to-[#234E70]",
  },
  {
    id: 4,
    title: "Research & Publications",
    description:
      "Faculty members actively engaged in research with publications in international journals and presentations at conferences.",
    shortDescription:
      "Active research with publications in international journals and conference presentations.",
    image: null,
    icon: "📄",
    color: "from-[#FFAE50] to-[#B6862C]",
  },
  {
    id: 5,
    title: "Infrastructure Development",
    description:
      "State-of-the-art laboratories, library, and facilities for enhanced learning and research activities.",
    shortDescription:
      "Modern laboratories, library, and facilities for enhanced learning and research.",
    image: null,
    icon: "🏗️",
    color: "from-[#0097B2] to-[#234E70]",
  },
  {
    id: 6,
    title: "Student Scholarships",
    description:
      "Comprehensive scholarship programs supporting deserving students and promoting educational accessibility.",
    shortDescription:
      "Comprehensive scholarship programs supporting deserving students.",
    image: null,
    icon: "💎",
    color: "from-[#FFAE50] to-[#B6862C]",
  },
];

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual backend API endpoint
        // const response = await fetch('/api/achievements');
        // const data = await response.json();
        // setAchievements(data);

        // For now, use default data
        setAchievements(defaultAchievements);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching achievements:", error);
        setAchievements(defaultAchievements);
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      {/* Page Header */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">
              ACHIEVEMENTS &amp; RECOGNITION
            </h1>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3 px-6 text-sm text-gray-600 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium"
          >
            Home
          </Link>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Achievements</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#0097B2]/5 to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-[#FFAE50]/5 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-6 sm:py-8 md:py-10">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {achievements.map((achievement, index) => (
                <ScrollAnimation
                  key={achievement.id}
                  direction="fadeUp"
                  delay={index * 100}
                  duration={600}
                >
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    {/* Image/Icon Container with Hover Effect */}
                    <div
                      className={`relative w-full h-48 sm:h-56 overflow-hidden bg-gradient-to-br ${
                        achievement.color || "from-[#0097B2] to-[#234E70]"
                      } group`}
                    >
                      {achievement.image ? (
                        <Image
                          src={achievement.image}
                          alt={achievement.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 group-hover:opacity-80">
                          <div className="text-6xl sm:text-7xl opacity-90">
                            {achievement.icon || "🏆"}
                          </div>
                        </div>
                      )}

                      {/* Dark Overlay Gradient for Title Visibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-90"></div>

                      {/* Hover Overlay with Description */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#234E70]/95 via-[#0097B2]/95 to-[#234E70]/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 flex items-center justify-center p-4 sm:p-6">
                        <div className="text-center">
                          <p className="text-white text-sm sm:text-base leading-relaxed font-medium line-clamp-5">
                            {achievement.shortDescription ||
                              achievement.description ||
                              "No description available."}
                          </p>
                        </div>
                      </div>

                      {/* Title Overlay - Always visible at bottom, fades on hover */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 z-20 transition-opacity duration-300 group-hover:opacity-0">
                        <h3 className="text-white text-lg sm:text-xl font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,1)] line-clamp-2">
                          {achievement.title}
                        </h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6">
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
                        {achievement.description}
                      </p>
                      <div className="flex items-center justify-center">
                        <div
                          className={`inline-flex items-center space-x-2 bg-gradient-to-r ${
                            achievement.color || "from-[#0097B2] to-[#234E70]"
                          } text-white px-4 py-2 rounded-full shadow-md`}
                        >
                          <span className="text-lg">
                            {achievement.icon || "🏆"}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold">
                            Achievement
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          )}

          {!loading && achievements.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No achievements available
              </h3>
              <p className="text-gray-500">
                Achievements will be displayed here when available.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
