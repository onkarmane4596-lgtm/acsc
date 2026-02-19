"use client";

import { useState } from "react";
import {
  Target,
  BookOpen,
  Users,
  Lightbulb,
  Building,
  GraduationCap,
  Gavel,
  Heart,
  LayoutDashboard
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function PerspectivePlanPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const TABS = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard size={18} /> },
    { id: "general", label: "General Objectives", icon: <Target size={18} /> },
    { id: "curricular", label: "Curricular Aspects", icon: <BookOpen size={18} /> },
    { id: "teaching", label: "Teaching & Learning", icon: <Users size={18} /> },
    { id: "research", label: "Research & Innovation", icon: <Lightbulb size={18} /> },
    { id: "infrastructure", label: "Infrastructure", icon: <Building size={18} /> },
    { id: "student", label: "Student Support", icon: <GraduationCap size={18} /> },
    { id: "governance", label: "Governance", icon: <Gavel size={18} /> },
    { id: "values", label: "Values & Practices", icon: <Heart size={18} /> },
  ];

  const data = {
    general: [
      "To fulfill the recommendations of NAAC Peer Team",
      "To implement NEP 2020 in the college",
      "To conduct orientation program for newly admitted students",
      "To face NAAC for 3rd Cycle",
      "To prepare for Academic and Administrative Audit (AAA)",
      "To conduct Student Induction Programme (SIP)"
    ],
    curricular: [
      "To start self-designed add-on courses",
      "To introduce internship/on-job training",
      "To assign projects to students",
      "To register students for SWAYAM MOOC courses",
      "To introduce add-on/certificate/diploma courses in foreign languages",
      "To organize workshops on revised syllabi",
      "To conduct feedback using separate software"
    ],
    teaching: [
      "To increase student enrollment",
      "To fulfill reserved category seats",
      "To strengthen Mentor-Mentee Scheme",
      "To decrease dropout ratio",
      "To bridge the gap between advanced and slow learners",
      "To initiate participative/experiential/problem-solving pedagogy",
      "To provide hands-on/on-job training through field visits",
      "To enhance ICT use",
      "To fulfill full-time permanent staff",
      "To add more Ph.D. staff",
      "To reform evaluation method at the college level",
      "To bring out variations in continuous evaluation system",
      "To prepare mechanism to assess Attainment of Outcomes"
    ],
    research: [
      "To organize University/State/National/International level Seminar/Conference/Workshop seeking funds from funding agencies or self-funded to strengthen the research culture of the College",
      "To install Incubation Centre in the College to promote entrepreneurship among the students",
      "Apply and get MRPs from various agencies",
      "To promote the teaching staff for research publications",
      "To publish proceeding/book with ISBN and research papers/articles in UGC Care Listed ISSN Journals especially e-journals",
      "To organize Lead College Scheme activities to support teaching-learning process for the benefit of the students and teachers",
      "Motivate teachers for e-content development",
      "To organize lecture series of successful personnel",
      "To inculcate research culture among faculty as well as students",
      "To start research oriented Wall Paper for students",
      "To emphasize on interdisciplinary research activities",
      "To promote faculty/students exchange programmes",
      "To enhance students' participation in research through Avishkar and other research competitions",
      "To make students and faculty aware about the Institutional and Social Responsibilities (ISR)",
      "To strengthen the NSS/NCC activities",
      "To contribute concretely in NSS adopted village",
      "To strengthen NCC Unit",
      "To organize environmental, social and health awareness activities",
      "To organise cleanliness campaign in Nagthane cemetery",
      "To conduct outreach programmes for societal benefits",
      "To increase Collaborations, Linkages and MoUs for academic and extension activities"
    ],
    infrastructure: [
      "To expand and renovate the infrastructural facilities as per the requirements",
      "To establish digital library",
      "Renovation of Administrative Office with 100% computing",
      "Develop/Renovate Science Laboratories to face the challenges of NEP 2020",
      "To construct separate science classrooms and auditorium",
      "Develop eco-friendly College campus",
      "To add more number of books by collecting books from others as a donation",
      "Develop smart classrooms for enjoyable and students friendly teaching-learning",
      "To construct sports complex and open gym",
      "To purchase software for online feedback",
      "To purchase Management Information Software for smooth functioning of administration",
      "To set up Language Laboratory for Marathi, Hindi and English",
      "To provide facilities like hostel, canteen and transport"
    ],
    student: [
      "To organize skill development programs",
      "To establish vocational guidance center",
      "To start financial welfare scheme",
      "To appeal to NGOs for support",
      "To strengthen placement and career counseling cell",
      "To enhance competitive exam guidance",
      "To motivate alumni",
      "To publish alumni booklet",
      "To increase alumni financial contribution",
      "To organize sports activities",
      "To organize cultural programs",
      "To provide comprehensive student support services"
    ],
    governance: [
      "To implement the college's vision and mission",
      "To involve students and teachers in decision-making",
      "To chalk out strategic plan (2024-2029)",
      "To frame bodies/committees for decentralization",
      "To enhance e-governance",
      "To execute welfare schemes for staff and students",
      "To provide financial support for academic excellence",
      "To organize workshops for staff training",
      "To conduct audits",
      "To plan resource utilization",
      "To promote faculty development"
    ],
    values: [
      "To promote gender equity",
      "To organize women empowerment activities",
      "To provide facilities for gender sensitization",
      "To take initiative for alternative energy resources",
      "To conduct various audits (Green, Environment, Gender, Energy)",
      "To provide user-friendly facilities for differently-abled students",
      "To update code of conduct handbook",
      "To organize days for national integration",
      "To implement best practices",
      "To foster the college's distinctiveness"
    ]
  };

  const OverviewTab = () => (
    <div className="space-y-8 animate-fade-in-up">
      <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 border border-slate-200 shadow-sm">
        <h2 className="text-3xl font-bold text-[#234E70] mb-4">Five-Year Strategic Vision</h2>
        <div className="h-1 w-20 bg-[#0097B2] rounded-full mb-6"></div>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">
          This comprehensive perspective plan outlines our strategic objectives and action items for the period
          <span className="font-bold text-[#234E70]"> 2024-2029</span>, aligned with our institutional vision and mission. The plan encompasses eight key areas contributing to holistic institutional development.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {TABS.filter(t => t.id !== 'overview').map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-[#0097B2] hover:shadow-md transition-all duration-300 group text-left"
            >
              <div className="w-10 h-10 bg-[#E6F3FF] rounded-lg flex items-center justify-center text-[#234E70] group-hover:bg-[#234E70] group-hover:text-white transition-colors">
                {tab.icon}
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-[#0097B2]">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#234E70] rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">Our Commitment</h3>
          <p className="text-cyan-100 leading-relaxed max-w-3xl">
            This perspective plan reflects our unwavering commitment to academic excellence, innovative curriculum development, transformative teaching-learning practices, research excellence, state-of-the-art infrastructure, comprehensive student support, effective governance, and strong institutional values.
          </p>
        </div>
      </div>
    </div>
  );

  const DetailTab = ({ title, items }) => (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h2 className="text-3xl font-bold text-[#234E70] mb-2">{title}</h2>
        <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">Strategic Objectives 2024-2029</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {items.map((item, idx) => (
            <div key={idx} className="p-5 hover:bg-slate-50 transition-colors flex gap-4 group">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center font-bold text-sm group-hover:bg-[#234E70] group-hover:text-white transition-all duration-300">
                {idx + 1}
              </div>
              <p className="text-slate-700 font-medium leading-relaxed group-hover:text-[#234E70] transition-colors pt-1">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Topbar />
      <Header />
      <Navbar />

      <main className="flex-grow pb-12 relative z-10">
        {/* HEADER */}
        <div className="relative overflow-hidden bg-[#234E70] py-10">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
            <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
              Perspective Plan
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Five-Year Strategic Vision (2024-2029)
            </p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
              <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
              <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
            </div>
          </div>

          {/* Decorative abstract shape */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/20 blur-[100px] rounded-full"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/50 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
              <div className="flex flex-col gap-1.5">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                                            w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                            ${activeTab === tab.id
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                                        `}
                  >
                    <span className={`transition-all duration-300 ${activeTab === tab.id ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                      {tab.icon}
                    </span>
                    <span className="flex-grow">{tab.label}</span>
                    {activeTab === tab.id && (
                      <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full animate-pulse shadow-[0_0_8px_#FFAE50]"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CONTENT AREA */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 min-h-[600px] border border-gray-100 relative overflow-hidden">

              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0097B2]/5 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

              <div className="relative z-10">
                {activeTab === "overview" && <OverviewTab />}
                {activeTab === "general" && <DetailTab title="General Objectives" items={data.general} />}
                {activeTab === "curricular" && <DetailTab title="Curricular Aspects" items={data.curricular} />}
                {activeTab === "teaching" && <DetailTab title="Teaching, Learning & Evaluation" items={data.teaching} />}
                {activeTab === "research" && <DetailTab title="Research, Innovations & Extension" items={data.research} />}
                {activeTab === "infrastructure" && <DetailTab title="Infrastructure & Learning Resources" items={data.infrastructure} />}
                {activeTab === "student" && <DetailTab title="Student Support & Progression" items={data.student} />}
                {activeTab === "governance" && <DetailTab title="Governance, Leadership & Management" items={data.governance} />}
                {activeTab === "values" && <DetailTab title="Institutional Values & Best Practices" items={data.values} />}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
