"use client";

import { FiBarChart2, FiThumbsUp, FiUsers } from "react-icons/fi";

export default function FeedbackAnalysisClient() {
  const feedbackData = [
    {
      title: "Student Feedback",
      desc: "Analysis of feedback received from students regarding curriculum, teaching-learning process and facilities.",
      score: "4.2 / 5",
    },
    {
      title: "Teacher Feedback",
      desc: "Feedback analysis from teachers focusing on academic environment, governance and support system.",
      score: "4.4 / 5",
    },
    {
      title: "Alumni Feedback",
      desc: "Suggestions and feedback from alumni for institutional development and academic excellence.",
      score: "4.1 / 5",
    },
    {
      title: "Employer Feedback",
      desc: "Employer feedback on student performance, skills, ethics and employability.",
      score: "4.3 / 5",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e3f2fd] via-[#f7fbff] to-white">

      {/* HEADER */}
      <div className="relative py-14 shadow-md">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2]" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide">
            FEEDBACK ANALYSIS
          </h1>
          <p className="mt-3 text-white/90">
            Stakeholder-wise Feedback Collection & Analysis
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* OVERVIEW */}
        <div className="grid md:grid-cols-3 gap-8 mb-14">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-white/60">
            <FiUsers className="text-3xl text-[#234E70] mb-4" />
            <h3 className="text-xl font-bold text-[#234E70] mb-2">
              Stakeholders Covered
            </h3>
            <p className="text-gray-600">
              Students, Teachers, Alumni and Employers are actively involved in the feedback system.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-white/60">
            <FiBarChart2 className="text-3xl text-[#234E70] mb-4" />
            <h3 className="text-xl font-bold text-[#234E70] mb-2">
              Data Analysis
            </h3>
            <p className="text-gray-600">
              Feedback is systematically analyzed and used for continuous academic improvement.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-white/60">
            <FiThumbsUp className="text-3xl text-[#234E70] mb-4" />
            <h3 className="text-xl font-bold text-[#234E70] mb-2">
              Quality Enhancement
            </h3>
            <p className="text-gray-600">
              Outcomes of feedback help the institution enhance quality and best practices.
            </p>
          </div>
        </div>

        {/* FEEDBACK CARDS */}
        <div className="grid sm:grid-cols-2 gap-10">
          {feedbackData.map((item, index) => (
            <div
              key={index}
              className="relative bg-white/75 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white/60 p-8
              hover:-translate-y-1 hover:shadow-3xl transition-all duration-300"
            >
              <h2 className="text-2xl font-bold text-[#234E70] mb-3">
                {item.title}
              </h2>

              <p className="text-gray-700 mb-6">
                {item.desc}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">
                  Overall Satisfaction
                </span>
                <span className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white font-bold shadow">
                  {item.score}
                </span>
              </div>

              {/* Accent Bar */}
              <div className="absolute left-0 top-8 h-16 w-1 rounded-full bg-gradient-to-b from-[#FFAE50] to-[#f97316]" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
