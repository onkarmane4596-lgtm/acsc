"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
  CheckCircle,
  BookOpen,
  Award,
  GraduationCap,
  Layers,
  TrendingUp
} from "lucide-react";

export default function CoursesContent() {
  const certificateCourses = [
    { id: 1, name: "Certificate Course in Spoken English", dept: "English" },
    { id: 2, name: "Certificate Course in Modi Script", dept: "History" },
    { id: 3, name: "Certificate Course in Travel & Tourism", dept: "Geography" },
    { id: 4, name: "Certificate Course in Yoga", dept: "Physical Education" },
    { id: 5, name: "Certificate Course in Soil & Water Analysis", dept: "Chemistry" },
  ];

  const addOnCourses = [
    { id: 1, name: "Add-on Course in Banking", dept: "Economics" },
    { id: 2, name: "Add-on Course in Tally ERP 9", dept: "Commerce" },
    { id: 3, name: "Add-on Course in Web Designing", dept: "Computer Science" },
  ];

  const valueAddedCourses = [
    { id: 1, name: "Value Added Course in Human Values", dept: "All Faculties" },
    { id: 2, name: "Value Added Course in Environmental Studies", dept: "Science" },
  ];

  const stats = [
    { label: "Certificate Courses", value: certificateCourses.length, icon: Award, color: "blue" },
    { label: "Add-on Courses", value: addOnCourses.length, icon: Layers, color: "emerald" },
    { label: "Value Added", value: valueAddedCourses.length, icon: TrendingUp, color: "orange" },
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
              Academic Courses
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Enhancing employability and skills through specialized programs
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

        {/* STATS OVERVIEW */}
        <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4 group hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-14 h-14 bg-${stat.color}-50 text-${stat.color}-600 rounded-xl flex items-center justify-center group-hover:bg-${stat.color}-600 group-hover:text-white transition-colors`}>
                  <stat.icon size={28} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-[#234E70]">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 space-y-16">

          {/* Certificate Courses */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-1 bg-blue-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-[#234E70]">Certificate Courses</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificateCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-200 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Award size={24} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">Certified</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#234E70] mb-2 leading-tight group-hover:text-blue-700 transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                    <BookOpen size={14} />
                    Dept. of {course.dept}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Add-on Courses */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-1 bg-emerald-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-[#234E70]">Add-on Courses</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {addOnCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-emerald-200 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Layers size={24} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">Skill Based</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#234E70] mb-2 leading-tight group-hover:text-emerald-700 transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                    <BookOpen size={14} />
                    Dept. of {course.dept}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Value Added Courses */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-1 bg-orange-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-[#234E70]">Value Added Courses</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {valueAddedCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-orange-200 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <CheckCircle size={24} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">Development</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#234E70] mb-2 leading-tight group-hover:text-orange-700 transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                    <BookOpen size={14} />
                    {course.dept}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
