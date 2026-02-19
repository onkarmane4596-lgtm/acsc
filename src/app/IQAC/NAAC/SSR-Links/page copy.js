"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

export default function BestPracticesPage() {
  const bestPractices = [
    {
      title: "Student Mentoring and Career Guidance",
      objective: "To provide personalized support to students for their academic and career development",
      context: "Recognizing the need for individual attention and guidance in diverse student backgrounds",
      practice: "Each faculty member is assigned a group of students as mentees. Regular one-on-one meetings are conducted to discuss academic progress, career aspirations, and personal challenges. Mentors maintain detailed records and provide continuous support throughout the academic journey.",
      evidence: [
        "Mentor-mentee meeting records",
        "Student feedback on mentoring",
        "Career placement data showing improved outcomes",
        "Alumni testimonials"
      ],
      outcomes: [
        "Improved student retention rates",
        "Better academic performance",
        "Higher placement percentages",
        "Enhanced student satisfaction"
      ],
      resources: "Faculty time, infrastructure for counseling, career guidance resources",
      year: "2018-19 onwards"
    },
    {
      title: "Community Engagement through Extension Activities",
      objective: "To develop social responsibility and contribute to community development",
      context: "Commitment to social outreach and creating socially conscious graduates",
      practice: "Systematic organization of extension activities through NSS, community service programs, health camps, literacy campaigns, environmental awareness drives, and rural development initiatives. Students and faculty actively participate in community service throughout the year.",
      evidence: [
        "NSS activity reports",
        "Photographs and documentation",
        "Community feedback",
        "Impact assessment reports"
      ],
      outcomes: [
        "Development of social consciousness among students",
        "Positive community impact",
        "Enhanced institutional reputation",
        "Student leadership development"
      ],
      resources: "NSS unit, volunteers, community partnerships, funding for activities",
      year: "2015-16 onwards"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* ===== Global Header ===== */}
      <Topbar />
      <Header />
      <Navbar />

      {/* ===== Page Title Section ===== */}
      <section className="relative bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-6 md:py-8 shadow-md">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide mb-2">
            Best Practices
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Institutional Best Practices for Quality Enhancement
          </p>
        </div>
      </section>

      {/* ===== Breadcrumb ===== */}
      <div className="bg-gray-100 py-3 px-6 text-sm text-gray-600 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium"
          >
            Home
          </Link>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium">
            IQAC/NAAC
          </span>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Best Practices</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Institutional Best Practices
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Exemplary Practices for Quality Education
              </p>
            </div>
          </div>
          <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Best practices are unique institutional initiatives that have proven successful in achieving specific objectives and have potential for replication. These practices demonstrate institutional commitment to quality enhancement and innovation in higher education.
            </p>
            <p>
              Each best practice is carefully documented with clear objectives, implementation methodology, evidence of success, and measurable outcomes, as per NAAC guidelines.
            </p>
          </div>
        </div>

        {/* Best Practices */}
        {bestPractices.map((practice, index) => (
          <div key={index} className="mb-8">
            <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-t-2xl p-5 md:p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <span className="text-xl md:text-2xl font-bold">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                    {practice.title}
                  </h3>
                  <div className="inline-block bg-white/20 px-3 py-1 rounded-full">
                    <p className="text-xs text-white font-semibold">
                      Since {practice.year}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-b-2xl shadow-lg border-2 border-gray-200 border-t-0 p-5 md:p-6">
              {/* Objective */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-[#0097B2]/10 rounded flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-[#234E70]">Objective</h4>
                </div>
                <p className="text-sm text-gray-700 ml-8">{practice.objective}</p>
              </div>

              {/* Context */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-[#B6862C]/10 rounded flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#B6862C]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-[#234E70]">Context</h4>
                </div>
                <p className="text-sm text-gray-700 ml-8">{practice.context}</p>
              </div>

              {/* Practice */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-[#FFAE50]/10 rounded flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#FFAE50]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-[#234E70]">The Practice</h4>
                </div>
                <p className="text-sm text-gray-700 ml-8">{practice.practice}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Evidence */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <h4 className="text-sm md:text-base font-bold text-[#234E70]">Evidence of Success</h4>
                  </div>
                  <ul className="space-y-1 ml-8">
                    {practice.evidence.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-[#0097B2] mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcomes */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                      <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <h4 className="text-sm md:text-base font-bold text-[#234E70]">Outcomes</h4>
                  </div>
                  <ul className="space-y-1 ml-8">
                    {practice.outcomes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-[#B6862C] mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Resources */}
              <div className="mt-5 pt-5 border-t border-gray-200">
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-[#234E70]">Resources Required:</span>
                  <span className="text-xs text-gray-700">{practice.resources}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                Replicability and Sustainability
              </h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                These best practices have been carefully documented and can be adopted by other institutions with contextual modifications. The practices are sustainable through institutional commitment, stakeholder involvement, and systematic implementation frameworks.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}
