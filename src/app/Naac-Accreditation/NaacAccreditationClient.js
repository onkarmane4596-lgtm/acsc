"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  CheckCircle,
  Calendar,
  Clock,
  Download,
  Search,
  Eye,
  Award,
  BarChart
} from "lucide-react";

export default function NAACAccreditationPage() {
  const [selectedCycle, setSelectedCycle] = useState("");
  const [certificatesData, setCertificatesData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cycles, setCycles] = useState([]);

  useEffect(() => {
    async function fetchCertificates() {
      try {
        const res = await fetch("/api/naac-certificates", { next: { revalidate: 60 } });
        if (!res.ok) {
          throw new Error("Failed to fetch NAAC certificates");
        }
        const result = await res.json();

        if (result.success && Array.isArray(result.data)) {
          // Group data by cycle
          const grouped = result.data.reduce((acc, item) => {
            const cycle = item.cycle || "Other Documents";
            if (!acc[cycle]) {
              acc[cycle] = [];
            }
            acc[cycle].push({
              id: item.id,
              title: item.title,
              link: item.file_url,
              date: item.created_at,
              cgpa: item.cgpa
            });
            return acc;
          }, {});

          // Sort cycles logic
          const sortedCycles = Object.keys(grouped).sort();
          // You might want custom sorting if cycles are "Cycle 1", "Cycle 2" to ensure numeric order
          // But strict string sort is often "Cycle 1", "Cycle 2" which works.

          setCertificatesData(grouped);
          setCycles(sortedCycles);

          if (sortedCycles.length > 0) {
            setSelectedCycle(sortedCycles[0]);
          }
        }
      } catch (err) {
        console.error("Error loading certificates:", err);
        setError("Failed to load NAAC documents.");
      } finally {
        setLoading(false);
      }
    }

    fetchCertificates();
  }, []);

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
            NAAC ACCREDITATION
          </h1>
          <p className="text-[#FFAE50] font-bold text-lg tracking-wide uppercase">
            National Assessment and Accreditation Council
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
              <h3 className="text-[#234E70] font-black uppercase tracking-wider text-xs mb-4 px-2">Accreditation Cycles</h3>
              <div className="flex flex-col gap-2">
                {loading && (
                  <div className="space-y-2">
                    {[1, 2].map(i => (
                      <div key={i} className="h-12 bg-slate-100 rounded-xl animate-pulse"></div>
                    ))}
                  </div>
                )}
                {!loading && cycles.map((cycle) => (
                  <button
                    key={cycle}
                    onClick={() => setSelectedCycle(cycle)}
                    className={`
                                    w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                    ${selectedCycle === cycle
                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                      }
                                `}
                  >
                    <span className={`transition-all duration-300 ${selectedCycle === cycle ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                      <Award size={18} />
                    </span>
                    <span className="flex-grow">{cycle}</span>
                    {selectedCycle === cycle && (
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
                  <h3 className="text-xl font-bold text-slate-700">Unable to load documents</h3>
                  <p className="text-slate-500 mt-2">{error}</p>
                </div>
              ) : (
                <div className="space-y-8 animate-fade-in-up relative z-10">
                  <div>
                    <h2 className="text-3xl font-bold text-[#234E70] mb-2 flex items-center gap-3">
                      {selectedCycle}
                    </h2>
                    <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">
                      Certificates & Reports
                    </p>
                  </div>

                  {/* TABLE */}
                  <div className="overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-100 ring-1 ring-black/5">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#234E70] text-white">
                            <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em] text-cyan-200/60 w-16 text-center">Sr.</th>
                            <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em] w-1/2">Certificate Detail</th>
                            <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em]">CGPA / Date</th>
                            <th className="p-4 font-bold text-[10px] uppercase tracking-[0.2em] text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {certificatesData[selectedCycle] && certificatesData[selectedCycle].length > 0 ? (
                            certificatesData[selectedCycle].map((doc, idx) => (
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
                                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">NAAC Document</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-4">
                                  <div className="flex flex-col gap-1">
                                    {doc.cgpa && (
                                      <div className="flex items-center gap-2 text-[#0097B2] text-xs font-bold">
                                        <BarChart size={14} />
                                        {doc.cgpa}
                                      </div>
                                    )}
                                    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold">
                                      <Clock size={12} />
                                      {new Date(doc.date).toLocaleDateString(undefined, {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                      })}
                                    </div>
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
                              <td colSpan="4" className="p-16 text-center">
                                <div className="flex flex-col items-center justify-center gap-4">
                                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                                    <Search size={24} className="text-slate-300" />
                                  </div>
                                  <p className="text-slate-500 font-medium">No certificates found for {selectedCycle}</p>
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
