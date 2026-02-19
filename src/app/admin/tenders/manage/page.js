"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { FiEdit, FiTrash2, FiEye, FiSearch, FiFileText, FiPlus, FiCalendar, FiArrowLeft, FiClock, FiUser } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import { useRouter } from "next/navigation";

export default function ManageTendersPage() {
  const [tenders, setTenders] = useState([]);
  const [search, setSearch] = useState("");
  const { setLoading } = useLoading();
  const router = useRouter();

  useEffect(() => {
    fetchTenders();
  }, []);

  const fetchTenders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/tenders");
      if (res.ok) {
        const result = await res.json();
        setTenders(result.data);
      } else {
        Swal.fire("Error", "Failed to fetch tenders", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const deleteTender = async (id) => {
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
        const res = await fetch(`/api/admin/tenders/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          Swal.fire("Deleted!", "Tender has been deleted.", "success");
          fetchTenders();
        } else {
          Swal.fire("Error", "Failed to delete tender", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Connection failed", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const isExpired = (date) => {
    return new Date(date) < new Date();
  };

  const filteredTenders = tenders.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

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
                <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Manage Tenders</h1>
            </div>
            <p className="text-slate-400 text-xs font-bold mt-1 ml-11 uppercase tracking-widest italic">Official tender notices management</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0097B2] transition-colors" />
              <input
                type="text"
                placeholder="Search by tender name..."
                className="pl-11 pr-4 py-2.5 bg-white border-2 border-slate-100 rounded-xl focus:border-[#0097B2]/40 outline-none w-72 text-sm font-bold text-slate-700 transition-all shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Link
              href="/admin/tenders/add"
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transition-all transform hover:scale-[1.02]"
            >
              <FiPlus size={18} /> New Tender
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
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">SR. No</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Tender Name</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Create Date</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Starting Date</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">End Date</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredTenders.length > 0 ? (
                  filteredTenders.map((t, index) => (
                    <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 text-sm font-black text-slate-400">
                        {(index + 1).toString().padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-50 text-[#0097B2] rounded-lg flex items-center justify-center shrink-0 shadow-sm border border-blue-100">
                             <FiFileText size={14} />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-black text-slate-700 tracking-tight group-hover:text-[#234E70] transition-colors">{t.name}</span>
                            <span className="text-[9px] font-black text-[#0097B2] mt-0.5">{t.year}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-500">
                        {new Date(t.created_at).toLocaleDateString('en-GB')}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-600">
                        {new Date(t.start_date).toLocaleDateString('en-GB')}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${isExpired(t.end_date) ? "bg-red-50 text-red-500 border border-red-100" : "bg-emerald-50 text-emerald-500 border border-emerald-100"}`}>
                           {new Date(t.end_date).toLocaleDateString('en-GB')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={t.pdf_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-slate-400 hover:text-[#0097B2] hover:bg-blue-50 rounded-lg transition-all"
                            title="View PDF"
                          >
                            <FiEye size={18} />
                          </a>
                          <Link
                            href={`/admin/tenders/edit/${t.id}`}
                            className="p-2 text-slate-400 hover:text-[#234E70] hover:bg-slate-100 rounded-lg transition-all"
                            title="Edit"
                          >
                            <FiEdit size={18} />
                          </Link>
                          <button
                            onClick={() => deleteTender(t.id)}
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
                    <td colSpan="4" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-slate-50 rounded-[24px] flex items-center justify-center text-slate-200">
                           <FiFileText size={32} />
                        </div>
                        <p className="text-slate-400 font-black text-xs uppercase tracking-widest">No tenders found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>Active Tenders Monitoring</span>
                <span>Total: {filteredTenders.length} Entries</span>
          </div>
        </div>
      </div>
    </div>
  );
}
