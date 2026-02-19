"use client";

import { useState } from "react";
import {
  Heart,
  Globe,
  Zap,
  Monitor,
  Award,
  Star
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function QualityDashboardPage() {
  const [activeTab, setActiveTab] = useState("core-values");

  const TABS = [
    { id: "core-values", label: "Core Values", icon: <Heart size={18} /> },
  ];

  const coreValues = [
    {
      title: "(i) Contributing to National Development",
      icon: <Globe size={24} />,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      content: "Most of the HEIs have a remarkable capacity to adapt to changes and at the same time, pursue the goals and objectives that they have set forth for themselves. Contributing to national development has always been an implicit goal of Indian HEIs. The role of HEIs is significant in human resource development and capacity building of individuals, to cater to the needs of the economy, society and the country as a whole, thereby, contributing to the development of the Nation. Serving the cause of social justice, ensuring equity and increasing access to higher education are a few ways by which HEIs can contribute to the national development. It is therefore appropriate that the Assessment and Accreditation (A&A) process of NAAC looks into the ways HEIs have been responding to and contributing towards national development."
    },
    {
      title: "(ii) Fostering Global Competencies among Students",
      icon: <Zap size={24} />,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      content: "The spiraling developments at the global level also warrant that the NAAC includes in its scope of assessment skill development of students, on par with their counterparts elsewhere in the world. With liberalization and globalization of economic activities, the need to develop skilled human resources of a high caliber is imperative. Consequently, the demand for internationally acceptable standards in higher education is evident. Therefore, the accreditation process of NAAC needs to examine the role of HEIs in preparing the students to achieve core competencies, to face the global challenges successfully. This requires that the HEIs be innovative, creative and entrepreneurial in their approach. Towards achieving this, HEIs may establish collaborations with industries, network with the neighborhood agencies/bodies and foster a closer relationship between the \"world of competent-learning\" and the \"world of skilled work\"."
    },
    {
      title: "(iii) Inculcating a Value System among Students",
      icon: <Heart size={24} />,
      color: "text-red-600",
      bgColor: "bg-red-50",
      content: "Although skill development is crucial to the success of students in the job market, skills are of less value in the absence of appropriate value systems. The HEIs have to shoulder the responsibility of inculcating desirable value systems among students. In a country like India, with cultural pluralities and diversities, it is essential that students imbibe the appropriate values commensurate with social, cultural, economic and environmental realities, at the local, national and universal levels. Whatever be the pluralities and diversities that exist in the country, there is a persisting concern for inculcating the core universal values like truth and righteousness apart from other values emphasized in the various policy documents of the country. The seeds of values such as cooperation and mutual understanding during the early stages of education have to be reiterated and re-emphasized at the higher education also through appropriate learning experiences and opportunities. The NAAC assessment therefore examines how these essential and desirable values are being inculcated in the students, by the HEIs."
    },
    {
      title: "(iv) Promoting the Use of Technology",
      icon: <Monitor size={24} />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      content: "Most of the significant developments that one can observe today can be attributed to the impact of Science and Technology. The recent technological advancements and innovations have significant impact on the structure and functioning of higher education institutions. The use of technology in administration, student support and evaluation has become imperative. NAAC encourages the HEIs to make use of technology in their day-to-day activities to ensure quality and transparency. This involves not only using technology as a learning resource but also employing it to manage institutional activities efficiently, such as electronic data management and maintaining institutional websites."
    },
    {
      title: "(v) Quest for Excellence",
      icon: <Award size={24} />,
      color: "text-green-600",
      bgColor: "bg-green-50",
      content: "Contributing to nation-building and skills development of students, HEIs should demonstrate a drive to develop themselves into centres of excellence. Excellence in all that they do. The 'Quest for Excellence' could start with the self-assessment process that helps in identifying the strengths and weaknesses in the functioning of the institution. The NAAC’s assessment and accreditation process acts as a catalyst for the institutions to achieve excellence. It is a continuous process and not a one-time event."
    }
  ];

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
              Core Values
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              NAAC Accreditation Framework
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

              <div className="animate-fade-in-up relative z-10">

                <div className="space-y-8">
                  {/* Introduction */}
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-slate-700 leading-relaxed text-justify">
                    <p className="mb-4">
                      Throughout the world, Higher Education Institutions (HEIs) function in a dynamic environment. The need to expand the system of higher education, the impact of technology on the educational delivery, the increasing private participation in higher education and the impact of globalization (including liberal cross-border and trans-national educational imperatives), have necessitated marked changes in the Indian higher education system.
                    </p>
                    <p>
                      These changes and the consequent shift in values have been taken into cognizance by NAAC while formulating the core values. Accordingly, in order to ensure external and internal validity and credibility, the QA process of NAAC is grounded within a value framework which is suitable and appropriate to the National context.
                    </p>
                    <div className="mt-4 font-semibold text-[#234E70] flex items-center gap-2">
                      <Star size={18} className="text-[#FFAE50] fill-current" />
                      <span>The framework is based on five core values detailed below:</span>
                    </div>
                  </div>

                  {/* Core Values List */}
                  <div className="space-y-6">
                    {coreValues.map((value, idx) => (
                      <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 ${value.bgColor} ${value.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                            {value.icon}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-[#234E70] mb-3 group-hover:text-[#0097B2] transition-colors">
                              {value.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed text-justify">
                              {value.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
