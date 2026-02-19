"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { FiEdit, FiTrash2, FiEye, FiSearch, FiFileText, FiImage, FiPlus, FiCalendar, FiArrowLeft } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import { useRouter } from "next/navigation";

export default function ManageNewspapersPage() {
  const [newspapers, setNewspapers] = useState([]);
  const [search, setSearch] = useState("");
  const { setLoading } = useLoading();
  const router = useRouter();

  useEffect(() => {
    fetchNewspapers();
  }, []);

  const fetchNewspapers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/newspapers");
      if (res.ok) {
        const data = await res.json();
        setNewspapers(data);
      } else {
        Swal.fire("Error", "Failed to fetch newspapers", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const deleteNewspaper = async (id) => {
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
        const res = await fetch(`/api/admin/newspapers/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          Swal.fire("Deleted!", "Newspaper has been deleted.", "success");
          fetchNewspapers();
        } else {
          Swal.fire("Error", "Failed to delete newspaper", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Connection failed", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredNewspapers = newspapers.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full bg-slate-50 flex flex-col overflow-hidden">
      {/* Header Section - Compact */}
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
                <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Newspapers</h1>
            </div>
            <p className="text-slate-400 text-xs font-bold mt-1 ml-11 uppercase tracking-widest italic">Manage daily news archives</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0097B2] transition-colors" />
              <input
                type="text"
                placeholder="Search newspapers..."
                className="pl-11 pr-4 py-2.5 bg-white border-2 border-slate-100 rounded-xl focus:border-[#0097B2]/40 outline-none w-64 text-sm font-bold text-slate-700 transition-all shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Link
              href="/admin/newspapers/add"
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transition-all transform hover:scale-[1.02]"
            >
              <FiPlus size={18} /> Add New
            </Link>
          </div>
        </div>
      </div>

      {/* Content Area - Optimized for screen fit */}
      <div className="flex-1 overflow-hidden p-4 md:p-6 pb-6">
        <div className="h-full bg-white rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col">
          <div className="overflow-auto admin-scrollbar flex-1">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/80 backdrop-blur-md">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Format</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Paper Details</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Publish Date</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Uploaded By</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredNewspapers.length > 0 ? (
                  filteredNewspapers.map((n) => (
                    <tr key={n.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${n.file_type === 'pdf' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'} shadow-sm`}>
                          {n.file_type === 'pdf' ? <FiFileText size={18} /> : <FiImage size={18} />}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-slate-700 tracking-tight group-hover:text-[#234E70] transition-colors">{n.title}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{n.file_type} format</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-500">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="text-slate-300" />
                          {new Date(n.news_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-tighter">
                          {n.author}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={n.file_path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-slate-400 hover:text-[#0097B2] hover:bg-blue-50 rounded-lg transition-all"
                            title="View"
                          >
                            <FiEye size={18} />
                          </a>
                          <Link
                            href={`/admin/newspapers/edit/${n.id}`}
                            className="p-2 text-slate-400 hover:text-[#234E70] hover:bg-slate-100 rounded-lg transition-all"
                            title="Edit"
                          >
                            <FiEdit size={18} />
                          </Link>
                          <button
                            onClick={() => deleteNewspaper(n.id)}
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
                        <p className="text-slate-400 font-black text-xs uppercase tracking-widest">No newspapers found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Footer Stats */}
          <div className="px-6 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>Total: {filteredNewspapers.length} Papers</span>
                <span>Nagthane Education Society</span>
          </div>
        </div>
      </div>
    </div>
  );
}
