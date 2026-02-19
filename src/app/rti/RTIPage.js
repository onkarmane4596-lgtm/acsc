"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  Scale,
  FileText,
  Shield,
  UserCheck,
  ChevronRight,
  Download
} from "lucide-react";

/**
 * RTIPage.jsx
 * Redesigned to match Facilities / Courses / Activities / Students Page Structure
 * - Sticky Sidebar
 * - Corporate Hero
 * - Structured RTI Data
 */

const rtiData = {
  declaration: {
    title: "Statutory Declaration",
    icon: Scale,
    description: "Statutory declaration under Section 4(1)(b) of the RTI Act 2005.",
    content: [
      {
        text: "Section 4(1)(b) of RTI Act 2005 covers the statutory declaration of Arts, Commerce and Science College, Nagthane Tal & Dist: Satara Website. It covers all the rules and regulations which are implemented by Government of Maharashtra."
      },
      {
        text: "Our College is a “College of co-education”, which is registered under society act by Govt. of Maharashtra and affiliated to Shivaji University, Kolhapur, Maharashtra. The College has a Governing Body which is approved by the authority appointed by Government of Maharashtra. It runs as per rules and regulations made by the Govt. from time to time."
      },
      {
        text: "The College comes under “Grant in Aid” category therefore financial transactions are audited by the government. The College has different Bodies to maintain all types of disciplines in the campus."
      },
      {
        text: "All the cells or committees of the institution are under Statutory Bodies and comes under section 4(1)(b) of RTI Act 2005. The applications under the RTI Act along with a postal order/demand draft for Rs.10.00 obtained in favour of Principal, Arts, Commerce and Science College, Nagthane Tal & Dist: Satara may be sent to the Public Information Officer (PIO) or handed over in his office. All information about the college under Section 4(1)(b) of RTI Act 2005 is open for the public and it can be obtained by a citizen of India."
      }
    ]
  },
  officers: {
    title: "RTI Officers",
    icon: UserCheck,
    description: "Details of the Public Information Officer (PIO) and Appellate Authority.",
    officers: [
      {
        name: "Captain Dr. Mahesh Gaikwad",
        designation: "Principal & Appellate Authority",
        department: "Arts, Commerce and Science College, Nagthane",
        contact: "Nagthane, Tal. & Dist. Satara"
      },
      {
        name: "Public Information Officer (PIO)",
        designation: "Public Information Officer",
        department: "Administrative Office",
        contact: "Arts, Commerce and Science College, Nagthane"
      }
    ],
    note: "For RTI applications: send application with postal order/demand draft for Rs.10.00 in favour of the Principal to the Public Information Officer (PIO) of the college."
  },
  downloads: {
    title: "RTI Act Download",
    icon: FileText,
    description: "Download the official Right to Information Act document.",
    items: [
      {
        title: "RTI Act 2005",
        pdfUrl: "/pdf/RTI-Act_0001.pdf"
      }
    ]
  }
};

export default function RTIPage() {
  const [activeTab, setActiveTab] = useState("declaration");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = rtiData[activeTab];
  const Icon = CurrentData.icon;

  const handleViewDocument = (url) => {
    if (url) window.open(url, "_blank");
    else alert("Document is not available yet.");
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Topbar />
      <Header />
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-[#234E70] py-12 md:py-10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
          <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-sm">
            Right to Information
          </h1>
          {/* <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Statutory declaration and public information — transparency for everyone.
          </p> */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
            <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.6)]"></div>
            <div className="h-1 w-12 bg-[#FFAE50]/80 rounded-full"></div>
          </div>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* SIDEBAR */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-2 sticky top-24 overflow-hidden">
            <div className="p-4 bg-[#F1F5F9] rounded-xl mb-2">
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">RTI Sections</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(rtiData).map((key) => {
                const item = rtiData[key];
                const isActive = activeTab === key;
                const ItemIcon = item.icon;

                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold text-left
                          ${isActive
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-md relative overflow-hidden"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                        `}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    )}
                    <ItemIcon className={`w-5 h-5 ${isActive ? "text-[#FFAE50]" : "text-slate-400 group-hover:text-[#0097B2]"}`} />
                    <span className="flex-grow">{item.title}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-white/70" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl shadow-xl min-h-[500px] border border-slate-100 overflow-hidden relative">

            {/* Header Banner */}
            <div className="bg-[#F8FAFC] border-b border-slate-100 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Icon className="w-64 h-64 text-[#234E70]" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3FF] text-[#0097B2] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0097B2]/20">
                  <Icon className="w-3 h-3" />
                  Transparency
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8 space-y-8">

              {/* Statutory Declaration */}
              {activeTab === "declaration" && (
                <div className="space-y-6">
                  {CurrentData.content.map((para, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <p className="text-slate-700 leading-relaxed text-lg text-justify">
                        {para.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* RTI Officers */}
              {activeTab === "officers" && (
                <div className="grid gap-6">
                  {CurrentData.officers.map((officer, idx) => (
                    <div key={idx} className="bg-[#F8FAFC] p-6 rounded-xl border border-slate-200 flex items-start gap-4">
                      <div className="p-3 bg-white rounded-full shadow-sm">
                        <UserCheck className="w-6 h-6 text-[#234E70]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#234E70]">{officer.name}</h3>
                        <p className="text-[#0097B2] font-semibold mb-1">{officer.designation}</p>
                        <p className="text-slate-600 text-sm">{officer.department}</p>
                        <p className="text-slate-500 text-sm">{officer.contact}</p>
                      </div>
                    </div>
                  ))}
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-800">
                    <strong>Note:</strong> {CurrentData.note}
                  </div>
                </div>
              )}

              {/* Downloads */}
              {activeTab === "downloads" && (
                <div className="grid gap-4">
                  {CurrentData.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#E6F3FF] rounded-lg text-[#0097B2]">
                          <FileText className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-[#234E70]">{item.title}</h3>
                      </div>
                      <button
                        onClick={() => handleViewDocument(item.pdfUrl)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0097B2] text-white font-bold rounded-lg shadow hover:bg-[#007A9B] hover:shadow-lg transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Download PDF
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Bottom Decorative Bar */}
            <div className="h-2 bg-gradient-to-r from-[#234E70] to-[#0097B2]"></div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
