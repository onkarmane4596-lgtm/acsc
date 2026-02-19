"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

import {
  History,
  UserCheck,
  Calendar,
  Award
} from "lucide-react";

export default function PastPrincipals() {
  const pastPrincipals = [
    { id: 1, name: "Mr. Sudhir Narayan Sawant", designation: "Incharge Principal", duration: "12/09/2000 to 31/08/2002" },
    { id: 2, name: "Mr. Manvendra Shivajirao Jadhav", designation: "Incharge Principal", duration: "01/09/2002 to 31/07/2008" },
    { id: 3, name: "Dr. Babasaheb Ganapati Dudhale", designation: "Principal", duration: "01/08/2008 to 31/03/2010" },
    { id: 4, name: "Dr. Ashok Aaba Karande", designation: "Principal", duration: "01/04/2008 to 30/06/2017" },
    { id: 5, name: "Dr. Shailaja Kalidas Mane", designation: "Incharge Principal", duration: "01/07/2017 to 02/07/2018" },
    { id: 6, name: "Dr. Subhash Vithoba Shelake", designation: "Incharge Principal", duration: "03/07/2018 to 31/05/2019" },
    { id: 7, name: "Dr. Jagannath Shamrao Patil", designation: "Principal", duration: "01/06/2019 to 31/08/2022" },
    { id: 8, name: "Dr. Ajitkumar Dadaso Jadhav", designation: "Incharge Principal", duration: "01/09/2022 to 12/04/2023" },
    { id: 9, name: "Prof. (Dr.) Satish Ramchandra Ghatge", designation: "Incharge Principal", duration: "13/04/2023 to 15/02/2024" },
    { id: 10, name: "Captain Dr. Mahesh Gaikwad", designation: "Incharge Principal", duration: "16/02/2024 onwards" },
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
              Past Principals
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Honoring Our Distinguished Leaders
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
        <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <History size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Legacy</p>
                <h3 className="text-xl font-bold text-[#234E70]">24+ Years</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <UserCheck size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Leaders</p>
                <h3 className="text-xl font-bold text-[#234E70]">{pastPrincipals.length} Principals</h3>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                <Award size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Current</p>
                <h3 className="text-lg font-bold text-[#234E70]">Capt. Dr. M. Gaikwad</h3>
              </div>
            </div>
          </div>
        </div>

        {/* LIST */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 md:p-8 bg-slate-50 border-b border-slate-200">
              <h2 className="text-2xl font-bold text-[#234E70]">Chronological List</h2>
              <p className="text-slate-500 text-sm">
                A history of academic leadership at Arts, Commerce and Science College, Nagthane.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {pastPrincipals.map((principal) => (
                <div key={principal.id} className="p-6 md:p-8 hover:bg-blue-50/50 transition-colors flex flex-col md:flex-row md:items-center gap-4 md:gap-8 group">

                  <div className="flex-shrink-0">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#234E70]/10 text-[#234E70] font-bold text-sm group-hover:bg-[#234E70] group-hover:text-white transition-colors">
                      {principal.id}
                    </span>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-lg md:text-xl font-bold text-[#234E70] mb-1 group-hover:text-blue-700 transition-colors">
                      {principal.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 md:gap-4 text-sm font-medium">
                      <span className={`px-2 py-0.5 rounded-md ${principal.designation === "Principal"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}>
                        {principal.designation}
                      </span>
                    </div>
                  </div>

                  <div className="flex-shrink-0 text-slate-500 text-sm font-medium flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    <Calendar size={14} />
                    {principal.duration}
                  </div>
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
