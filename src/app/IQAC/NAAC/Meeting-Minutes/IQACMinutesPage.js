"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  Calendar,
  Clock,
  Download,
  Search,
  Eye,
  CheckCircle,
  FileCheck
} from "lucide-react";

export default function IQACMinutesPage() {
  const [selectedYear, setSelectedYear] = useState("");
  const [minutesData, setMinutesData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [years, setYears] = useState([]);

  useEffect(() => {
    async function fetchMinutes() {
      try {
        const res = await fetch("/api/iqac-minutes", { next: { revalidate: 60 } });
        if (!res.ok) {
          throw new Error("Failed to fetch IQAC minutes");
        }
        const result = await res.json();

        if (result.success && Array.isArray(result.data)) {
          // Group data by year
          const grouped = result.data.reduce((acc, item) => {
            const year = item.year;
            if (!acc[year]) {
              acc[year] = { minutes: [], atr: [] };
            }

            const doc = {
              title: item.type || "IQAC Document",
              link: item.pdf_url,
              date: item.created_at
            };

            // Categorize by type (minutes vs ATR)
            // 'Action Taken Report' is the specific type for ATRs
            const typeLower = (item.type || "").toLowerCase();
            if (typeLower.includes("action taken") || typeLower.includes("atr")) {
              acc[year].atr.push(doc);
            } else {
              // Default to minutes for 'Minutes', null, or any other type
              acc[year].minutes.push(doc);
            }

            return acc;
          }, {});

          // Sort years descending
          const sortedYears = Object.keys(grouped).sort((a, b) => {
            // Extract starting year for comparison (e.g., "2024" from "2024-25")
            const yearA = parseInt(a.split('-')[0]);
            const yearB = parseInt(b.split('-')[0]);
            return yearB - yearA;
          });

          setMinutesData(grouped);
          setYears(sortedYears);

          if (sortedYears.length > 0) {
            setSelectedYear(sortedYears[0]);
          }
        }
      } catch (err) {
        console.error("Error loading minutes:", err);
        setError("Failed to load meeting minutes.");
      } finally {
        setLoading(false);
      }
    }

    fetchMinutes();
  }, []);

  const renderTable = (data, title, icon, emptyMessage) => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-[#234E70] flex items-center gap-2 border-l-4 border-[#FFAE50] pl-3">
        {icon}
        {title}
      </h3>
      <div className="overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-100 ring-1 ring-black/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#234E70] text-white">
                <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em] text-cyan-200/60 w-16 text-center">Sr.</th>
                <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em] w-1/2">Document Detail</th>
                <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em]">Upload Date</th>
                <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data && data.length > 0 ? (
                data.map((doc, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group/row">
                    <td className="p-4 text-slate-400 font-bold text-xs text-center border-r border-slate-50">
                      {(idx + 1).toString().padStart(2, '0')}
                    </td>
                    <td className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-sky-50 text-[#0097B2] rounded-lg group-hover/row:bg-[#0097B2] group-hover/row:text-white transition-colors duration-300">
                          <FileText size={18} />
                        </div>
                        <div>
                          <h4 className="text-slate-700 font-bold text-sm leading-snug group-hover/row:text-[#234E70] transition-colors">{doc.title}</h4>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                        <Clock size={14} className="text-slate-400" />
                        {new Date(doc.date).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      {doc.link ? (
                        <a
                          href={doc.link}
                          target="_blank"
                          className="inline-flex items-center gap-2 text-[10px] font-black text-white bg-[#0097B2] hover:bg-[#234E70] px-4 py-2 rounded-lg shadow-md hover:shadow-cyan-900/20 transition-all uppercase tracking-wider transform hover:-translate-y-0.5"
                        >
                          <Eye size={14} />
                          <span>View</span>
                        </a>
                      ) : (
                        <span className="text-slate-300 text-xs font-bold italic px-3">Unavailable</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-8 text-center bg-slate-50/50">
                    <p className="text-slate-400 text-sm italic">{emptyMessage}</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HEADER */}
      <div className="relative overflow-hidden bg-[#234E70] py-10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
          <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
            IQAC MINUTES
          </h1>
          <p className="text-[#FFAE50] font-bold text-lg tracking-wide uppercase">
            Internal Quality Assurance Cell
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
            <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
            <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
          </div>
        </div>

        {/* Decorative abstract shape */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/20 blur-[100px] rounded-full"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/50 blur-[100px] rounded-full"></div>
      </div>

      <main className="flex-grow p-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
              <h3 className="text-[#234E70] font-black uppercase tracking-wider text-xs mb-4 px-2">Academic Years</h3>
              <div className="flex flex-col gap-2">
                {loading && (
                  <div className="space-y-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-12 bg-slate-100 rounded-xl animate-pulse"></div>
                    ))}
                  </div>
                )}
                {!loading && years.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`
                                    w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                    ${selectedYear === year
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                                `}
                  >
                    <span className={`transition-all duration-300 ${selectedYear === year ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                      <Calendar size={18} />
                    </span>
                    <span className="flex-grow">Academic Year {year}</span>
                    {selectedYear === year && (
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

              {loading ? (
                <div className="absolute inset-0 bg-white/90 z-20 flex justify-center items-center backdrop-blur-sm">
                  <div className="w-12 h-12 border-4 border-[#0097B2] border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="bg-red-50 p-4 rounded-full mb-4">
                    <FileText size={32} className="text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-700">Unable to load minutes</h3>
                  <p className="text-slate-500 mt-2">{error}</p>
                </div>
              ) : (
                <div className="space-y-12 animate-fade-in-up relative z-10">
                  <div>
                    <h2 className="text-3xl font-bold text-[#234E70] mb-2 flex items-center gap-3">
                      {/* <span className="text-[#0097B2] opacity-80">#</span> */}
                      Academic Year {selectedYear}
                    </h2>
                    <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">
                      Meeting Minutes & Action Taken Reports
                    </p>
                  </div>

                  {/* MINUTES SECTION */}
                  {renderTable(
                    minutesData[selectedYear]?.minutes || [],
                    "Meeting Minutes",
                    <FileCheck size={24} className="text-[#0097B2]" />,
                    "No Meeting Minutes uploaded for this year."
                  )}

                  {/* ATR SECTION */}
                  {renderTable(
                    minutesData[selectedYear]?.atr || [],
                    "Action Taken Reports (ATR)",
                    <CheckCircle size={24} className="text-[#FFAE50]" />,
                    "No Action Taken Reports uploaded for this year."
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
