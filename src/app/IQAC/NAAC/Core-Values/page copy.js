"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";

export default function QualityDashboardPage() {
  const keyMetrics = [
    { label: "Student Satisfaction", value: "85%", trend: "+5%", color: "bg-blue-500" },
    { label: "Faculty with Ph.D.", value: "45%", trend: "+8%", color: "bg-green-500" },
    { label: "Research Publications", value: "75", trend: "+12", color: "bg-yellow-500" },
    { label: "Placement Rate", value: "72%", trend: "+6%", color: "bg-purple-500" },
    { label: "Infrastructure Score", value: "88%", trend: "+3%", color: "bg-pink-500" },
    { label: "Academic Performance", value: "82%", trend: "+4%", color: "bg-indigo-500" }
  ];

  const criteriaScores = [
    { criterion: "Curricular Aspects", score: 3.5, maxScore: 4.0 },
    { criterion: "Teaching-Learning & Evaluation", score: 3.3, maxScore: 4.0 },
    { criterion: "Research & Extension", score: 3.2, maxScore: 4.0 },
    { criterion: "Infrastructure & Resources", score: 3.6, maxScore: 4.0 },
    { criterion: "Student Support", score: 3.4, maxScore: 4.0 },
    { criterion: "Governance & Leadership", score: 3.5, maxScore: 4.0 },
    { criterion: "Institutional Values", score: 3.7, maxScore: 4.0 }
  ];

  const recentActivities = [
    { activity: "IQAC Meeting Conducted", date: "15 Oct 2024", status: "Completed" },
    { activity: "Faculty Development Program", date: "10 Oct 2024", status: "Completed" },
    { activity: "Student Feedback Collection", date: "05 Oct 2024", status: "Ongoing" },
    { activity: "Curriculum Review Workshop", date: "28 Sep 2024", status: "Completed" },
    { activity: "Internal Quality Audit", date: "20 Sep 2024", status: "Completed" }
  ];

  const getScorePercentage = (score, maxScore) => {
    return (score / maxScore) * 100;
  };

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
            Quality Dashboard
          </h1>
          <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto">
            Real-time Quality Metrics and Performance Indicators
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
          <span className="text-[#234E70] font-semibold">Quality Dashboard</span>
        </div>
      </div>

      {/* ===== Main Content Section ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#0097B2]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#0097B2]/10 rounded-xl flex items-center justify-center text-[#0097B2]">
              <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#234E70]">
                Quality Performance Dashboard
              </h2>
              <p className="text-xs md:text-sm text-[#B6862C] font-semibold">
                Last Updated: October 2024
              </p>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            This dashboard provides a comprehensive overview of institutional quality metrics,
            performance indicators, and key achievements across various parameters.
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="mb-8">
          <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-4">
            Key Performance Indicators
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {keyMetrics.map((metric, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-md border-2 border-gray-200 hover:border-[#0097B2] hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-10 h-10 ${metric.color} rounded-lg flex items-center justify-center mb-3`}>
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-[#234E70] mb-1">{metric.value}</p>
                <p className="text-xs text-gray-600 mb-2">{metric.label}</p>
                <div className="flex items-center gap-1">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-xs text-green-600 font-semibold">{metric.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Criteria-wise Performance */}
        <div className="mb-8">
          <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-4">
            NAAC Criteria Performance
          </h3>
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200">
            <div className="space-y-4">
              {criteriaScores.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-[#234E70]">
                      {item.criterion}
                    </span>
                    <span className="text-sm font-bold text-[#0097B2]">
                      {item.score} / {item.maxScore}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-[#0097B2] to-[#234E70] h-3 rounded-full transition-all duration-500"
                      style={{ width: `${getScorePercentage(item.score, item.maxScore)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities & Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Activities */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-4">
              Recent Quality Activities
            </h3>
            <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
              <div className="divide-y divide-gray-200">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify之间 gap-3">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-[#234E70] mb-1">
                          {activity.activity}
                        </h4>
                        <p className="text-xs text-gray-600">{activity.date}</p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          activity.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {activity.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-4">
              Quick Statistics
            </h3>
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-md border-2 border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Students</p>
                    <p className="text-2xl font-bold text-[#234E70]">1,250</p>
                  </div>
                  <div className="w-12 h-12 bg-[#0097B2]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-md border-2 border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Faculty Members</p>
                    <p className="text-2xl font-bold text-[#234E70]">62</p>
                  </div>
                  <div className="w-12 h-12 bg-[#B6862C]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#B6862C]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
                      <path d="M3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-md border-2 border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Programs Offered</p>
                    <p className="text-2xl font-bold text-[#234E70]">18</p>
                  </div>
                  <div className="w-12 h-12 bg-[#FFAE50]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#FFAE50]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#F8FCDB] to-[#FFFBC4] rounded-2xl p-6 border-l-4 border-[#B6862C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#B6862C]/10 rounded-xl flex items-center justify-center text-[#B6862C] flex-shrink-0">
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-base md:text-lg font-bold text-[#234E70] mb-2">
                Data Verification &amp; Validation
              </h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                All data presented on this dashboard is verified by respective departments and validated by IQAC. The metrics are updated regularly to reflect the most current institutional performance. For detailed reports and analysis, please contact the IQAC office.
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
