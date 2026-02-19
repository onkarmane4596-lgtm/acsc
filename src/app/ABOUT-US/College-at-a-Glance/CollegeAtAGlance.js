"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Image from "next/image";

import {
  Users,
  GraduationCap,
  Building2,
  Award,
  BookOpen,
  Microscope,
  Briefcase,
  MapPin,
  Mail,
  Globe
} from "lucide-react";

export default function CollegeAtAGlance() {
  const statistics = [
    { id: 1, label: "Total Students", value: "599", icon: Users, color: "blue", sub: "Active Learners" },
    { id: 2, label: "Teaching Staff", value: "33", icon: GraduationCap, color: "emerald", sub: "Highly Qualified" },
    { id: 3, label: "Non-Teaching", value: "07", icon: Users, color: "orange", sub: "Support Staff" },
    { id: 4, label: "Departments", value: "12", icon: Building2, color: "purple", sub: "Academic Wings" },
    { id: 5, label: "Ratio", value: "1:18", icon: Users, color: "cyan", sub: "Teacher-Student" },
    { id: 6, label: "NAAC Grade", value: "A+", icon: Award, color: "pink", sub: "CGPA 3.42" },
  ];

  const departments = {
    arts: {
      name: "Arts",
      icon: BookOpen,
      color: "amber",
      list: ["Marathi", "Hindi", "English", "History", "Sociology", "Economics", "Political Science"]
    },
    commerce: {
      name: "Commerce",
      icon: Briefcase,
      color: "blue",
      list: ["Accountancy", "Business Administration"]
    },
    science: {
      name: "Science",
      icon: Microscope,
      color: "emerald",
      list: ["Chemistry", "Botany", "Computer Science"]
    }
  };

  const contactInfo = {
    website: "www.accnagthane.in",
    emails: ["acc_nagthane@yahoo.com", "iqac.accnagthane@gmail.com"],
    coords: { lat: "17.5655° N", long: "74.0467° E" },
    principal: "Captain Dr. Mahesh Gaikwad"
  };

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
              College at a Glance
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Excellence in Education Since 2000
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

        {/* HERO IMAGE */}
        <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-16">
          <div className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="/app/college.jpg"
              alt="Arts, Commerce and Science College, Nagthane"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white max-w-2xl">
              <span className="bg-[#FFAE50] text-[#234E70] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Est. 2000
              </span>
              <h2 className="text-2xl md:text-4xl font-bold mb-2">Arts, Commerce and Science College, Nagthane</h2>
              <p className="text-white/80 text-sm md:text-base">Affiliated to Shivaji University, Kolhapur</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 space-y-16">

          {/* STATS GRID */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 bg-[#FFAE50] rounded-full"></div>
              <h2 className="text-2xl font-bold text-[#234E70]">Key Statistics</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {statistics.map((stat) => (
                <div key={stat.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all text-center group">
                  <div className={`w-10 h-10 mx-auto bg-${stat.color}-50 text-${stat.color}-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <stat.icon size={20} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#234E70] mb-1">{stat.value}</h3>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">{stat.label}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* DEPARTMENTS */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 bg-[#0097B2] rounded-full"></div>
              <h2 className="text-2xl font-bold text-[#234E70]">Academic Wings</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.values(departments).map((dept, index) => (
                <div key={index} className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow group">
                  <div className={`bg-${dept.color}-50 p-6 flex items-center justify-between border-b border-${dept.color}-100`}>
                    <h3 className={`text-xl font-bold text-${dept.color}-800`}>{dept.name}</h3>
                    <div className={`w-10 h-10 bg-white text-${dept.color}-600 rounded-full flex items-center justify-center shadow-sm`}>
                      <dept.icon size={20} />
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-2">
                      {dept.list.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${dept.color}-400`}></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* INFO & CONTACT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Principal Info */}
            <div className="bg-[#234E70] text-white rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-1">Current Leadership</h3>
              <p className="text-cyan-200 text-sm mb-6">In-Charge Principal</p>
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                <p className="font-bold text-lg">{contactInfo.principal}</p>
              </div>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h3 className="text-xl font-bold text-[#234E70] mb-6">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Website</p>
                    <a href={`https://${contactInfo.website}`} target="_blank" className="font-semibold text-[#234E70] hover:text-blue-600 transition-colors">
                      {contactInfo.website}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Email</p>
                    <div className="space-y-1">
                      {contactInfo.emails.map(email => (
                        <a key={email} href={`mailto:${email}`} className="block font-semibold text-[#234E70] hover:text-orange-600 transition-colors text-sm">
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Coordinates</p>
                    <p className="font-semibold text-[#234E70] text-sm">
                      {contactInfo.coords.lat}, {contactInfo.coords.long}
                    </p>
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
