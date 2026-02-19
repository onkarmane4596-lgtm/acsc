"use client";

import { useState } from "react";
import { FiFileText } from "react-icons/fi";

export default function SSRLinksPage() {
  const [selected, setSelected] = useState("criterion1");

  const criteria = [
    {
      id: "criterion1",
      short: "Criterion I",
      title: "Criterion I – Curricular Aspects",
      docs: [
        "1.1.1 Curriculum Delivery",
        "1.1.3 Teachers Participation on Various Bodies",
        "1.2.1 CBCS / Elective Course System",
        "1.2.2 Add-on / Certificate Courses",
        "1.2.3 Students Enrolled in Certificate Courses",
      ],
    },
    {
      id: "criterion2",
      short: "Criterion II",
      title: "Criterion II – Teaching Learning & Evaluation",
      docs: [
        "Sanctioned Posts Yearwise (2016–2021)",
        "GOI / State Govt Reservation Policy",
        "2.2.1 Advanced & Slow Learners",
        "2.3.1 Student Centric Teaching Methods",
        "2.3.2 Use of ICT in Teaching",
        "2.6.1 Internal Evaluation Process",
      ],
    },
    {
      id: "criterion3",
      short: "Criterion III",
      title: "Criterion III – Research, Innovation & Extension",
      docs: [
        "3.1.3 Seminars / Conferences / Workshops",
        "3.2.1 Research Publications",
        "3.3.1 Extension Activities",
        "3.4.1 Alumni Association Activities",
      ],
    },
    {
      id: "criterion4",
      short: "Criterion IV",
      title: "Criterion IV – Infrastructure & Learning Resources",
      docs: [
        "4.1.1 Physical Facilities",
        "4.2.1 Library Resources",
        "4.3.1 IT Infrastructure",
        "4.4.1 Maintenance of Facilities",
      ],
    },
    {
      id: "criterion5",
      short: "Criterion V",
      title: "Criterion V – Student Support & Progression",
      docs: [
        "5.1.1 Scholarships & Financial Support",
        "5.2.1 Student Progression",
        "5.3.1 Sports & Cultural Activities",
        "5.4.1 Alumni Engagement",
      ],
    },
    {
      id: "criterion6",
      short: "Criterion VI",
      title: "Criterion VI – Governance, Leadership & Management",
      docs: [
        "6.1.1 Vision & Mission",
        "6.2.1 Strategic Plan",
        "6.3.1 Faculty Empowerment",
        "6.4.1 Financial Management",
      ],
    },
    {
      id: "criterion7",
      short: "Criterion VII",
      title: "Criterion VII – Institutional Values & Best Practices",
      docs: [
        "7.1.1 Gender Equity Initiatives",
        "7.1.2 Environmental Consciousness",
        "7.2.1 Best Practices",
        "7.3.1 Institutional Distinctiveness",
      ],
    },
  ];

  const activeCriterion = criteria.find((c) => c.id === selected);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef5fb] via-white to-[#f7fbff]">

      {/* HEADER */}
      <div className="relative py-14">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide">
            SSR LINKS
          </h1>
          <p className="mt-2 text-white/90">
            NAAC Self Study Report – Criterion-wise Documents
          </p>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">

        {/* LEFT SIDEBAR */}
        <aside className="md:col-span-3">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-5 sticky top-24">
            {criteria.map((c) => {
              const active = selected === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelected(c.id)}
                  className={`w-full mb-3 px-5 py-3 rounded-2xl font-semibold transition-all
                  ${
                    active
                      ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg scale-[1.03]"
                      : "bg-[#f4f8fc] text-[#234E70] hover:bg-[#0097B2]/10"
                  }`}
                >
                  {c.short}
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <section className="md:col-span-9">
          <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-10">

            {/* CRITERION TITLE */}
            <h2 className="text-2xl md:text-3xl font-bold text-[#234E70] mb-8 border-l-4 border-[#FFAE50] pl-4">
              {activeCriterion.title}
            </h2>

            {/* TABLE */}
            <div className="overflow-hidden rounded-2xl border border-gray-200">
              <table className="w-full">
                <thead className="bg-[#f1f6ff]">
                  <tr>
                    <th className="p-4 text-left text-sm font-semibold text-gray-700 w-16">
                      Sr.
                    </th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-700">
                      Metric / Document Title
                    </th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-700 w-32">
                      View
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {activeCriterion.docs.map((doc, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-[#f9fbff] transition"
                    >
                      <td className="p-4 text-gray-600">{i + 1}</td>
                      <td className="p-4 font-medium text-gray-800">
                        {doc}
                      </td>
                      <td className="p-4 text-center">
                        <a
                          href="#"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
                          bg-[#234E70]/10 text-[#234E70] font-semibold
                          hover:bg-[#234E70] hover:text-white transition"
                        >
                          <FiFileText /> PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
