"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  ExternalLink,
  FileText,
  Users,
  LayoutGrid,
  ChevronRight,
  Loader2
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function FeedbackLinksPage() {
  const [feedbackLinks, setFeedbackLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");

  useEffect(() => {
    fetch("/api/feedback-links")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFeedbackLinks(data);
        } else {
          console.error("API returned non-array data:", data);
          setFeedbackLinks([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading links:", err);
        setLoading(false);
      });
  }, []);

  // Extract unique types/stakeholders for sidebar
  const uniqueTypes = ["All", ...Array.from(new Set(feedbackLinks.map(link => link.type))).sort()];

  // Extract unique years for filter
  const uniqueYears = ["All", ...Array.from(new Set(feedbackLinks.map(link => link.year))).sort().reverse()];

  // Filter items
  const filteredLinks = feedbackLinks.filter(link => {
    const matchesTab = activeTab === "All" || link.type === activeTab;
    const matchesYear = selectedYear === "All" || link.year === selectedYear;
    const matchesSearch = link.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesYear && matchesSearch;
  });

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
              Feedback Links
            </h1>
            <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
              Stakeholder Feedback Forms for Quality Enhancement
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
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">
                Filter by Stakeholder
              </h3>
              <div className="flex flex-col gap-1.5">
                {loading ? (
                  <div className="flex items-center justify-center py-8 text-slate-400">
                    <Loader2 className="animate-spin" size={24} />
                  </div>
                ) : (
                  uniqueTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setActiveTab(type)}
                      className={`
                                                w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                                ${activeTab === type
                          ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                          : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                        }
                                            `}
                    >
                      <span className={`transition-all duration-300 ${activeTab === type ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                        {type === "All" ? <LayoutGrid size={18} /> : <Users size={18} />}
                      </span>
                      <span className="flex-grow truncate">{type}</span>
                      {activeTab === type && (
                        <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full animate-pulse shadow-[0_0_8px_#FFAE50]"></div>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* CONTENT AREA */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 min-h-[600px] border border-gray-100 relative overflow-hidden">

              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0097B2]/5 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

              <div className="relative z-10">

                {/* Top Controls */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                  <div className="relative flex-grow">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                      <Search size={18} />
                    </div>
                    <input
                      type="text"
                      placeholder="Search feedback forms..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0097B2]/50 focus:border-[#0097B2] transition-all text-slate-700 placeholder:text-slate-400"
                    />
                  </div>
                  <div className="relative min-w-[180px]">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                      <Filter size={18} />
                    </div>
                    <select
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(e.target.value)}
                      className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0097B2]/50 focus:border-[#0097B2] transition-all text-slate-700 appearance-none cursor-pointer"
                    >
                      {uniqueYears.map(year => (
                        <option key={year} value={year}>
                          {year === "All" ? "All Years" : year}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronRight size={16} className="rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-[#234E70]">
                    {activeTab === "All" ? "All Forms" : `${activeTab} Feedback`}
                  </h2>
                  <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    {filteredLinks.length} form{filteredLinks.length !== 1 && 's'} found
                  </span>
                </div>

                {/* Main Grid */}
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <Loader2 className="animate-spin mb-4" size={48} />
                    <p>Loading feedback forms...</p>
                  </div>
                ) : filteredLinks.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group relative flex flex-col p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-xl hover:border-[#0097B2]/30 transition-all duration-300"
                      >
                        <div className="flex items-start mb-4">
                          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#234E70] group-hover:bg-[#E6F3FF] group-hover:text-[#0097B2] transition-colors">
                            <FileText size={20} />
                          </div>
                        </div>

                        <h3 className="font-bold text-slate-700 text-lg mb-1 group-hover:text-[#234E70] transition-colors line-clamp-2">
                          {link.title}
                        </h3>

                        <div className="flex items-center gap-2 mb-4">
                          <Users size={14} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-500">
                            {link.type}
                          </span>
                        </div>

                        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                          <span className="font-bold text-[#0097B2] group-hover:underline">fill form</span>
                          <ExternalLink size={16} className="text-slate-300 group-hover:text-[#0097B2] transition-colors" />
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                      <Search size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-600 mb-1">No forms found</h3>
                    <p className="text-slate-500 max-w-xs mx-auto mb-4">
                      We couldn't find any feedback forms matching your filters.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setActiveTab("All");
                        setSelectedYear("All");
                      }}
                      className="text-[#0097B2] font-bold hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
