"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { FiEdit, FiTrash2, FiEye, FiSearch, FiFileText, FiPlus, FiCalendar, FiArrowLeft, FiFilter } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import { useRouter } from "next/navigation";

export default function ManageGRReportsPage() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [filterYear, setFilterYear] = useState("");
  const { setLoading } = useLoading();
  const router = useRouter();

  const [years, setYears] = useState([]);

  useEffect(() => {
    fetchReports();
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/gr-reports");
      if (res.ok) {
        const result = await res.json();
        setReports(result.data);
      } else {
        Swal.fire("Error", "Failed to fetch GR reports", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const deleteReport = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#234E70",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/gr-reports/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          Swal.fire("Deleted!", "GR Report has been deleted.", "success");
          fetchReports();
        } else {
          Swal.fire("Error", "Failed to delete report", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Connection failed", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredReports = reports.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchesYear = filterYear === "" || r.year === filterYear;
    return matchesSearch && matchesYear;
  });

  return (
    <div className="h-full bg-slate-50 flex flex-col overflow-hidden">
      {/* Header Section */}
      <div className="p-4 md:p-6 pb-0">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
               <button 
                  onClick={() => router.back()}
                  className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-[#234E70]"
                >
                  <FiArrowLeft size={20} />
                </button>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">GR Reports</h1>
            </div>
            <p className="text-slate-400 text-xs font-bold mt-1 ml-11 uppercase tracking-widest italic">Government Resolutions & Documents</p>
          </div>

          <div className="flex items-center gap-3">
             <div className="relative group">
              <FiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0097B2] transition-colors" />
              <select
                className="pl-11 pr-4 py-2.5 bg-white border-2 border-slate-100 rounded-xl focus:border-[#0097B2]/40 outline-none w-48 text-sm font-bold text-slate-700 transition-all shadow-sm appearance-none cursor-pointer"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
              >
                <option value="">All Years</option>
                {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div className="relative group">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0097B2] transition-colors" />
              <input
                type="text"
                placeholder="Search by name..."
                className="pl-11 pr-4 py-2.5 bg-white border-2 border-slate-100 rounded-xl focus:border-[#0097B2]/40 outline-none w-64 text-sm font-bold text-slate-700 transition-all shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Link
              href="/admin/gr-reports/add"
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transition-all transform hover:scale-[1.02]"
            >
              <FiPlus size={18} /> Add New
            </Link>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden p-4 md:p-6 pb-6">
        <div className="h-full bg-white rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col">
          <div className="overflow-auto admin-scrollbar flex-1">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/80 backdrop-blur-md">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Name</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Year</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Author</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Date Added</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredReports.length > 0 ? (
                  filteredReports.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-red-50 text-red-500 rounded-lg flex items-center justify-center shrink-0">
                             <FiFileText size={16} />
                          </div>
                          <span className="text-sm font-black text-slate-700 tracking-tight group-hover:text-[#234E70] transition-colors">{r.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                         <span className="px-3 py-1 bg-blue-50 text-[#0097B2] rounded-full text-[10px] font-black uppercase tracking-tighter">
                          {r.year}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-500">
                        {r.author}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-500">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="text-slate-300" />
                          {new Date(r.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={r.pdf_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-slate-400 hover:text-[#0097B2] hover:bg-blue-50 rounded-lg transition-all"
                            title="View"
                          >
                            <FiEye size={18} />
                          </a>
                          <Link
                            href={`/admin/gr-reports/edit/${r.id}`}
                            className="p-2 text-slate-400 hover:text-[#234E70] hover:bg-slate-100 rounded-lg transition-all"
                            title="Edit"
                          >
                            <FiEdit size={18} />
                          </Link>
                          <button
                            onClick={() => deleteReport(r.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            title="Delete"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-slate-50 rounded-[24px] flex items-center justify-center text-slate-200">
                           <FiFileText size={32} />
                        </div>
                        <p className="text-slate-400 font-black text-xs uppercase tracking-widest">No GR reports found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Footer Stats */}
          <div className="px-6 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>Total: {filteredReports.length} Reports</span>
                <span>Nagthane Education Society</span>
          </div>
        </div>
      </div>
    </div>
  );
}
