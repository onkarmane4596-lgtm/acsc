"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Award,
  Image as ImageIcon,
  BookOpen,
  Mic,
  Activity,
  Calendar,
  Layers,
  FileText,
  Clock,
  Zap,
  ChevronRight,
  TrendingUp,
  Layout
} from "lucide-react";

export default function DepartmentDashboard() {
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const deptData = localStorage.getItem("department");
    if (deptData) {
      setDepartment(JSON.parse(deptData));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!department) return null;

  const stats = [
    {
      label: "My Profile",
      value: "Manage Settings",
      icon: Users,
      color: "bg-blue-500",
      link: "/department/profile",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      label: "Activities",
      value: "View Reports",
      icon: Activity,
      color: "bg-violet-500",
      link: "/department/student-centric-activities/manage",
      gradient: "from-violet-500 to-purple-400"
    },
    {
      label: "Achievements",
      value: "Track Awards",
      icon: Award,
      color: "bg-amber-500",
      link: "/department/achievements/manage",
      gradient: "from-amber-500 to-orange-400"
    },
    {
      label: "Gallery",
      value: "Manage Photos",
      icon: ImageIcon,
      color: "bg-rose-500",
      link: "/department/photo-gallery/manage",
      gradient: "from-rose-500 to-pink-400"
    }
  ];

  const quickActions = [
    {
      title: "Add Faculty",
      desc: "Register Staff",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
      href: "/department/faculty/addFaculty"
    },
    {
      title: "Add Activity",
      desc: "New Event",
      icon: Activity,
      color: "text-violet-600",
      bg: "bg-violet-50",
      href: "/department/student-centric-activities/add"
    },
    {
      title: "Add Achievement",
      desc: "Recognitions",
      icon: Award,
      color: "text-amber-600",
      bg: "bg-amber-50",
      href: "/department/achievements/add"
    },
    {
      title: "Upload Photo",
      desc: "Update Gallery",
      icon: ImageIcon,
      color: "text-rose-600",
      bg: "bg-rose-50",
      href: "/department/photo-gallery/add"
    },
    {
      title: "Add Publication",
      desc: "Research Paper",
      icon: BookOpen,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      href: "/department/research-publications/add"
    },
    {
      title: "Add Workshop",
      desc: "Seminar",
      icon: Mic,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      href: "/department/workshops-conferences/add"
    },
    {
      title: "Add MoU",
      desc: "Collaboration",
      icon: Layers,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      href: "/department/mou-linkages/add"
    },
    {
      title: "Update Syllabus",
      desc: "Course Content",
      icon: FileText,
      color: "text-slate-600",
      bg: "bg-slate-50",
      href: "/department/syllabus-workload/add"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">

      {/* Modern Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl shadow-blue-100/50 border border-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-3xl -ml-16 -mb-16"></div>

        <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              System Online
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight mb-2">
              Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">{department.depart_name}</span>
            </h1>
            {/* <p className="text-slate-500 max-w-lg text-lg leading-relaxed">
              Welcome to your command center. You have <span className="font-bold text-slate-700">3 pending</span> items to review today.
            </p> */}
          </div>

          {/* Minimalist Date Widget */}
          <div className="hidden md:flex flex-col items-center justify-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</span>
            <span className="text-4xl font-black text-slate-800 my-1">{new Date().getDate()}</span>
            <span className="text-sm font-medium text-blue-500">{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Modern Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Link href={stat.link} key={index} className="group relative rounded-2xl overflow-hidden bg-white shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 border border-slate-100">
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${stat.gradient}`}></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="bg-slate-50 rounded-lg p-1 group-hover:bg-blue-50 transition-colors">
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500" />
                </div>
              </div>
              <h3 className="text-slate-500 font-medium text-sm mb-1">{stat.label}</h3>
              <p className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{stat.value}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Quick Actions Grid */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                href={action.href}
                key={index}
                className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 hover:-translate-y-1 transition-all duration-300 group text-center"
              >
                <div className={`w-12 h-12 rounded-2xl ${action.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className={`w-6 h-6 ${action.color}`} />
                </div>
                <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">{action.title}</span>
                <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wide font-medium">{action.desc}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#234E70] to-[#0097B2] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">Need Assistance?</h3>
              <p className="text-blue-100 text-sm mb-6 opacity-90">
                Contact the IT department for help with your portal access or data management.
              </p>
              <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg">
                Contact Support
              </button>
            </div>
          </div>

          {/* <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                  <div>
                    <p className="text-xs text-slate-500">System check completed</p>
                    <p className="text-[10px] font-bold text-slate-400">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </div>

      </div>
    </div>
  );
}
