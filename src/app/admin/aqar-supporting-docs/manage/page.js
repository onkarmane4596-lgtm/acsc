"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { 
  FiPlus, FiArrowLeft, FiSearch, FiHash, 
  FiFilter, FiDatabase, FiSettings 
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import { useRouter } from "next/navigation";

export default function ManageAQARSupportingDocsPage() {
  const [records, setRecords] = useState([]);
  const [filterYear, setFilterYear] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const { setLoading } = useLoading();
  const router = useRouter();
  const [years, setYears] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchRecords();
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
        tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
  }, [filterYear]);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const url = filterYear === "all" 
        ? "/api/admin/aqar-supporting-docs" 
        : `/api/admin/aqar-supporting-docs?year=${filterYear}`;
        
      const res = await fetch(url);
      if (res.ok) {
        const result = await res.json();
        setRecords(result.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = async (id) => {
    const result = await Swal.fire({
      title: "Purge Confirmation",
      text: "Permanent removal of artifact from vault?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#234E70",
      confirmButtonText: "Confirm Purge",
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/aqar-supporting-docs/${id}`, { method: "DELETE" });
        if (res.ok) {
          Swal.fire({ title: "Purged", text: "Record removed.", icon: "success", timer: 1000, showConfirmButton: false });
          fetchRecords();
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredRecords = records.filter(r => 
    r.criterion_title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.metric_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.criteria_subpoint.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div className="h-[calc(100vh-80px)] bg-[#F8FAFC] flex flex-col p-4 lg:p-6 gap-6 overflow-hidden font-sans">
      
      {/* High-Performance Header */}
      <div className="flex items-center justify-between shrink-0 gap-8">
        <div className="flex items-center gap-6">
            <button 
              onClick={() => router.push("/admin")}
              className="w-12 h-12 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center justify-center text-slate-400 hover:text-[#234E70] transition-all"
            >
              <FiArrowLeft size={22} />
            </button>
            <div>
                <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight leading-none">AQAR Archives</h1>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mt-1.5 italic flex items-center gap-2">
                    <FiDatabase size={12} /> Central Registry Index
                </p>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-3 rounded-xl border border-slate-100 flex items-center gap-3 group focus-within:border-blue-200">
                <FiFilter size={16} className="text-slate-300" />
                <select 
                    value={filterYear}
                    onChange={(e) => setFilterYear(e.target.value)}
                    className="bg-transparent text-[11px] font-black uppercase tracking-widest outline-none text-slate-600 cursor-pointer appearance-none pr-6"
                >
                    <option value="all">Global Archive</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
            </div>

            <div className="relative group bg-white px-4 py-3 rounded-xl border border-slate-100 flex items-center w-80">
                <FiSearch size={16} className="text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                <input 
                    type="text" 
                    placeholder="SCAN ARCHIVE..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-4 bg-transparent text-[11px] font-black uppercase tracking-widest outline-none placeholder:text-slate-200"
                />
            </div>

            <Link
                href="/admin/aqar-supporting-docs/add"
                className="flex items-center gap-3 px-6 py-3 bg-[#234E70] text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-lg shadow-blue-900/10 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
            >
                <FiPlus size={16} /> New Artifact
            </Link>
        </div>
      </div>

      {/* Registry Table Hub - Scroll contained here */}
      <div className="flex-1 bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-50 overflow-hidden flex flex-col min-h-0">
        
        {/* Table Metrics Bar */}
        <div className="px-10 py-4 bg-slate-50/50 border-b border-slate-50 flex items-center justify-between shrink-0">
           <div className="flex items-center gap-8">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Indexed_Items: {filteredRecords.length}</span>
              <span className="hidden md:flex text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> System_Synced
              </span>
           </div>
           <FiSettings size={14} className="text-slate-200" />
        </div>

        <div className="flex-1 overflow-auto admin-scrollbar">
          <table className="w-full text-left border-separate border-spacing-0">
            <thead className="sticky top-0 z-10 bg-white/95 backdrop-blur-md">
              <tr className="border-b border-slate-200">
                <th className="px-10 py-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">year</th>
                <th className="px-10 py-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">CRITERION</th>
                <th className="px-10 py-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">CRITERIONsubpoint</th>
                <th className="px-10 py-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">matric id</th>
                <th className="px-10 py-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">matric Des</th>
                <th className="px-10 py-6 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-right">action button</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-all group">
                    {/* 1. Year */}
                    <td className="px-10 py-6 text-center">
                        <div className="flex flex-col items-center gap-2">
                            <span className="px-5 py-2 bg-slate-800 text-white rounded-xl text-lg font-black tracking-widest shadow-lg">
                                {r.year}
                            </span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-80">Column: year</span>
                        </div>
                    </td>

                    {/* 2. Criterion */}
                    <td className="px-10 py-6">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-sm font-black text-slate-800 uppercase tracking-tight group-hover:text-blue-600 transition-colors">{r.criterion_title}</span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-80 italic">Column: CRITERION</span>
                        </div>
                    </td>

                    {/* 3. Criterion Subpoint */}
                    <td className="px-10 py-6">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-sm font-black text-slate-700 uppercase tracking-tight">{r.criteria_subpoint}</span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-80 italic">Column: CRITERIONsubpoint</span>
                        </div>
                    </td>

                    {/* 4. Metric ID */}
                    <td className="px-10 py-6">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-base font-black text-[#234E70] uppercase tracking-tight">{r.metric_no || "N/A"}</span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-80 italic">Column: matric id</span>
                        </div>
                    </td>

                    {/* 5. Metric Description */}
                    <td className="px-10 py-6">
                        <div className="flex flex-col gap-1.5">
                            <p className="text-xs text-slate-600 font-bold leading-relaxed italic max-w-xs">"{r.metric_description}"</p>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-80 italic">Column: matric Des</span>
                        </div>
                    </td>

                    {/* 6. Actions */}
                    <td className="px-10 py-6 text-right">
                       <div className="flex flex-col items-end gap-2.5">
                        <a 
                            href={r.pdf_url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="px-6 py-2 bg-white border border-slate-200 text-[#234E70] hover:bg-[#234E70] hover:text-white rounded-lg text-[11px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95"
                        >
                            VIEW
                        </a>
                        <Link 
                            href={`/admin/aqar-supporting-docs/edit/${r.id}`} 
                            className="px-6 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-600 hover:text-white rounded-lg text-[11px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95"
                        >
                            EDIT
                        </Link>
                        <button 
                            onClick={() => deleteRecord(r.id)} 
                            className="px-6 py-2 bg-white border border-slate-200 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg text-[11px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95"
                        >
                            DELETE
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-10 py-32 text-center text-slate-200 font-black text-xl uppercase tracking-[0.5em] italic">No Artifacts In Vault</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx global>{`
        body { overflow: hidden !important; }
      `}</style>
    </div>
  );
}
