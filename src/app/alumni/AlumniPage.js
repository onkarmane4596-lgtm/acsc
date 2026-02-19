"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import {
  UserPlus,
  Award,
  Book,
  Users,
  FileText,
  ChevronRight,
  Download,
  Send,
  User
} from "lucide-react";

/**
 * AlumniPage.jsx
 * Redesigned to match Facilities / Courses / Activities / Students / RTI / Code of Conduct / Calendar Page Structure
 * - Sticky Sidebar
 * - Corporate Hero
 * - Comprehensive Alumni Registration Form
 * - Alumni Association Information
 */

const alumniData = {
  form: {
    title: "Alumni Registration Form",
    icon: UserPlus,
    description: "Join our alumni network. Stay connected, give back, and grow with us.",
  },
  certificate: {
    title: "Registration Certificate",
    icon: Award,
    description: "Official registration certificate of the Alumni Association.",
    pdfUrl: "/pdf/alumni/Alumni-Registration-Certificate.pdf", // Placeholder
  },
  body: {
    title: "Alumni Association Body",
    icon: Users,
    description: "The governing body and committee members of the Alumni Association.",
    pdfUrl: "/pdf/alumni/Alumni-Association-Body.pdf", // Placeholder
  },
  constitution: {
    title: "Association Constitution",
    icon: Book,
    description: "The constitution and by-laws governing the Alumni Association.",
    pdfUrl: "/pdf/alumni/Alumni-Association-Constitution.pdf", // Placeholder
  },
  list: {
    title: "Alumni List",
    icon: User,
    description: "Directory of our proud alumni.",
    isTable: true, // Marker for list view
  },
  // report: {
  //   title: "Annual Reports",
  //   icon: FileText,
  //   description: "Year-wise annual reports of Alumni Association activities and achievements.",
  //   items: [
  //     { year: "2023-24", title: "Annual Report 2023-24", pdfUrl: "/pdf/alumni/Alumni-Annual-Report-23-24.pdf" },
  //     { year: "2022-23", title: "Annual Report 2022-23", pdfUrl: "/pdf/alumni/Alumni-Annual-Report-22-23.pdf" },
  //     { year: "2021-22", title: "Annual Report 2021-22", pdfUrl: "/pdf/alumni/Alumni-Annual-Report-21-22.pdf" },
  //   ]
  // }
};

export default function AlumniPage() {
  const [activeTab, setActiveTab] = useState("form");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }, [activeTab]);

  const CurrentData = alumniData[activeTab];
  const Icon = CurrentData.icon;

  const handleViewDocument = (url) => {
    if (url) window.open(url, "_blank");
    else alert("Document is not available yet.");
  };

  // Form State
  const [formData, setFormData] = useState({
    firstName: "", middleName: "", lastName: "",
    gender: "", maritalStatus: "", dob: "",
    address: "", country: "", state: "", district: "", village: "",
    program: "", passingYear: "",
    workPlace: "", workOrg: "", workDesignation: "",
    mobile: "", altMobile: "", email: "",
    contribution: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Application Submitted Successfully! (Mock)");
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
            Alumni Connect
          </h1>
          {/* <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Celebrating our legacy, building our future together.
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
              <h3 className="text-[#234E70] font-bold uppercase text-xs tracking-wider">Alumni Corner</h3>
            </div>
            <div className="flex flex-col gap-1">
              {Object.keys(alumniData).map((key) => {
                const item = alumniData[key];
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
                {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3FF] text-[#0097B2] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0097B2]/20">
                  <Icon className="w-3 h-3" />
                  Network
                </div> */}
                <h2 className="text-3xl md:text-4xl font-black text-[#234E70] mb-4">{CurrentData.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {CurrentData.description}
                </p>
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="p-8">

              {/* REGISTRATION FORM */}
              {activeTab === "form" && (
                <form onSubmit={handleSubmit} className="space-y-8">

                  {/* Personal Information */}
                  <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 className="text-xl font-bold text-[#234E70] mb-6 border-b border-slate-200 pb-2">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">First Name *</label>
                        <input required name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter first name" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Middle Name</label>
                        <input name="middleName" value={formData.middleName} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter middle name" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Last Name *</label>
                        <input required name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter last name" />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Gender *</label>
                        <select required name="gender" value={formData.gender} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none bg-white">
                          <option value="">Select gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Marital Status *</label>
                        <select required name="maritalStatus" value={formData.maritalStatus} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none bg-white">
                          <option value="">Select marital status</option>
                          <option value="Single">Single</option>
                          <option value="Married">Married</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">DOB *</label>
                        <input required type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" />
                      </div>

                      <div className="md:col-span-3">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Address *</label>
                        <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter full address" />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Country *</label>
                        <input required name="country" value={formData.country} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter country" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">State *</label>
                        <input required name="state" value={formData.state} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter state" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">District *</label>
                        <input required name="district" value={formData.district} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter district" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Village</label>
                        <input name="village" value={formData.village} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Enter village name" />
                      </div>
                    </div>
                  </div>

                  {/* Other Information */}
                  <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 className="text-xl font-bold text-[#234E70] mb-6 border-b border-slate-200 pb-2">Other Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Program *</label>
                        <select required name="program" value={formData.program} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none bg-white">
                          <option value="">Select Program</option>
                          <option value="B.A.">B.A.</option>
                          <option value="B.Com.">B.Com.</option>
                          <option value="B.Sc.">B.Sc.</option>
                          {/* Add more as needed */}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Passing Year (e.g. 2022) *</label>
                        <input required name="passingYear" value={formData.passingYear} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="YYYY" />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Current Working Place</label>
                        <input name="workPlace" value={formData.workPlace} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Current city/location" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Current Working Organization</label>
                        <input name="workOrg" value={formData.workOrg} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Company/Org name" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Current Working Designation</label>
                        <input name="workDesignation" value={formData.workDesignation} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Job title" />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Mobile Number *</label>
                        <input required name="mobile" value={formData.mobile} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Contact number" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Alternate Mobile Number</label>
                        <input name="altMobile" value={formData.altMobile} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Alternate contact" />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none" placeholder="Email address" />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">What Can I Do For My College *</label>
                        <select required name="contribution" value={formData.contribution} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none bg-white">
                          <option value="">Select here</option>
                          <option value="Scholarship to student">Scholarship to student</option>
                          <option value="Library Development">Library Development</option>
                          <option value="Infrastructure Development">Infrastructure Development</option>
                          <option value="Laboratory updations">Laboratory updations</option>
                          <option value="Student counseling">Student counseling</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button type="submit" className="flex items-center gap-2 px-8 py-4 bg-[#234E70] text-white font-bold rounded-xl shadow-lg hover:bg-[#1a3b55] hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                      <Send className="w-5 h-5" />
                      Register
                    </button>
                  </div>

                </form>
              )}


              {/* DOCUMENT SECTIONS (Certificate, Body, Constitution) */}
              {(activeTab === "certificate" || activeTab === "body" || activeTab === "constitution") && (
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-[#234E70]">{CurrentData.title}</h3>
                    <a
                      href={CurrentData.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#0097B2] text-white text-sm font-bold rounded-lg hover:bg-[#007A9B] transition-all"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  </div>

                  <div className="bg-slate-100 p-1 h-[800px]">
                    <iframe
                      src={CurrentData.pdfUrl}
                      className="w-full h-full rounded-lg border border-slate-200 bg-white"
                      title={CurrentData.title}
                    >
                      <p className="p-8 text-center text-slate-500">
                        Your browser does not support PDFs.
                        <a href={CurrentData.pdfUrl} className="text-[#0097B2] font-bold underline ml-1">Download the PDF</a>.
                      </p>
                    </iframe>
                  </div>
                </div>
              )}

              {/* ANNUAL REPORTS SECTION */}
              {/* {activeTab === "report" && (
                <div className="space-y-6">
                  <div className="grid gap-4">
                    {CurrentData.items.map((item, index) => (
                      <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow gap-4">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-slate-50 rounded-lg text-[#234E70]">
                            <FileText className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#234E70]">{item.title}</h4>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                              {item.year}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {/* View Button */}
              {/* <a
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#0097B2] text-[#0097B2] font-bold rounded-lg hover:bg-blue-50 transition-colors w-full sm:w-auto"
                          >
                            View
                          </a> */}
              {/* Download Button */}
              {/* <a
                            href={item.pdfUrl}
                            download
                            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#0097B2] text-white font-bold rounded-lg hover:bg-[#007A9B] transition-colors w-full sm:w-auto"
                          >
                            <Download className="w-4 h-4" />
                            Download
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )} */}

              {/* ALUMNI LIST PLACEHOLDER */}
              {activeTab === "list" && (
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="p-6 bg-slate-50 border-b border-slate-200">
                    <h3 className="text-lg font-bold text-[#234E70]">Registered Alumni Directory</h3>
                  </div>
                  <div className="p-12 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-100 rounded-full text-slate-400 mb-6">
                      <User className="w-10 h-10" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-700 mb-2">Alumni List Coming Soon</h4>
                    <p className="text-slate-500">We are currently compiling the list of our esteemed alumni.</p>
                  </div>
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
