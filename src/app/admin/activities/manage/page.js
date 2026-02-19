"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { FiEdit, FiTrash2, FiEye, FiSearch, FiImage, FiPlus, FiCalendar, FiArrowLeft, FiActivity, FiUser } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import { useRouter } from "next/navigation";

export default function ManageActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState("");
  const { setLoading } = useLoading();
  const router = useRouter();

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/activities");
      if (res.ok) {
        const result = await res.json();
        setActivities(result.data);
      } else {
        Swal.fire("Error", "Failed to fetch activities", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const deleteActivity = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Activity photo and record will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#234E70",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/activities/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          Swal.fire("Deleted!", "Activity has been removed.", "success");
          fetchActivities();
        } else {
          Swal.fire("Error", "Failed to delete activity", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Connection failed", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredActivities = activities.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.activity_type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full bg-slate-50 flex flex-col overflow-hidden font-sans">
      {/* Header Section */}
      <div className="p-4 md:p-6 pb-2 shrink-0">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
               <button 
                  onClick={() => router.back()}
                  className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-[#234E70]"
                >
                  <FiArrowLeft size={20} />
                </button>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Manage Activities</h1>
            </div>
            <p className="text-slate-400 text-[10px] font-black mt-1 ml-11 uppercase tracking-[0.2em] italic">Record of student achievements & events</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0097B2] transition-colors" />
              <input
                type="text"
                placeholder="Search activities or types..."
                className="pl-11 pr-4 py-2.5 bg-white border-2 border-slate-100 rounded-xl focus:border-[#0097B2]/40 outline-none w-80 text-sm font-bold text-slate-700 transition-all shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Link
              href="/admin/activities/add"
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transition-all transform hover:scale-[1.02]"
            >
              <FiPlus size={18} /> Add Activity
            </Link>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden p-4 md:p-6 pt-0 pb-6">
        <div className="h-full bg-white rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col">
          <div className="overflow-auto admin-scrollbar flex-1">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/80 backdrop-blur-md">
                  <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">SR. No</th>
                  <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Activity Info</th>
                  <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Type & Year</th>
                  <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Activity Date</th>
                  <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Author</th>
                  <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredActivities.length > 0 ? (
                  filteredActivities.map((a, index) => (
                    <tr key={a.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 text-xs font-black text-slate-300">
                        {(index + 1).toString().padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-100 shadow-sm shrink-0 bg-slate-100">
                             <img src={a.photo_url} alt={a.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <span className="text-sm font-black text-slate-700 tracking-tight group-hover:text-[#234E70] transition-colors truncate max-w-[200px]">{a.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex flex-col gap-1">
                             <span className="text-[10px] font-black text-[#0097B2] bg-blue-50 px-2 py-0.5 rounded-full w-fit uppercase tracking-tighter">
                                {a.activity_type}
                             </span>
                             <span className="text-[10px] font-bold text-slate-400 ml-1 italic">{a.year}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-500">
                         <div className="flex items-center gap-2">
                           <FiCalendar className="text-slate-300" />
                           {new Date(a.activity_date).toLocaleDateString('en-GB')}
                         </div>
                      </td>
                      <td className="px-6 py-4 text-[11px] font-bold text-slate-400">
                        <div className="flex items-center gap-2 uppercase tracking-tight">
                            <FiUser className="opacity-50" /> {a.author}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={a.photo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-slate-400 hover:text-[#0097B2] hover:bg-blue-50 rounded-lg transition-all"
                            title="View Photo"
                          >
                            <FiEye size={16} />
                          </a>
                          <Link
                            href={`/admin/activities/edit/${a.id}`}
                            className="p-2 text-slate-400 hover:text-[#234E70] hover:bg-slate-100 rounded-lg transition-all"
                            title="Edit"
                          >
                            <FiEdit size={16} />
                          </Link>
                          <button
                            onClick={() => deleteActivity(a.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            title="Delete"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-slate-50 rounded-[24px] flex items-center justify-center text-slate-200">
                           <FiActivity size={32} />
                        </div>
                        <p className="text-slate-400 font-black text-xs uppercase tracking-widest">No activities records found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <span>School Enrichment Programs</span>
                <span>Total: {filteredActivities.length} Activities</span>
          </div>
        </div>
      </div>
    </div>
  );
}
