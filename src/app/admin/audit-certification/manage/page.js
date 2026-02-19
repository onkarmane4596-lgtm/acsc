"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { FiEdit, FiTrash2, FiEye, FiFileText, FiPlus, FiCalendar, FiArrowLeft, FiShield, FiTag, FiGrid } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import { useRouter } from "next/navigation";

const TABS = [
  { id: "all", label: "All Records", icon: <FiGrid /> },
  { id: "Audited Statements", icon: <FiFileText /> },
  { id: "ISO Certification", icon: <FiShield /> },
  { id: "NIRF", icon: <FiTag /> },
  { id: "AISHE", icon: <FiTag /> },
  { id: "Academic Audit", icon: <FiShield />, label: "Academic Audit" },
  { id: "Utilization Statements", icon: <FiFileText /> }
];

export default function ManageAuditCertificationPage() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [records, setRecords] = useState([]);
  const { setLoading } = useLoading();
  const router = useRouter();

  useEffect(() => {
    fetchRecords();
  }, [activeTab]);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const url = activeTab === "all" 
        ? "/api/admin/audit-certification" 
        : `/api/admin/audit-certification?category=${activeTab}`;
        
      const res = await fetch(url);
      if (res.ok) {
        const result = await res.json();
        setRecords(result.data);
      } else {
        Swal.fire("Error", "Failed to fetch records", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Permanent deletion cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#234E70",
      confirmButtonText: "Yes, delete!",
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/audit-certification/${id}`, { method: "DELETE" });
        if (res.ok) {
          Swal.fire("Deleted!", "Record has been removed.", "success");
          fetchRecords();
        } else {
          Swal.fire("Error", "Failed to delete record", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Connection failed", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="h-full bg-slate-50 flex flex-col overflow-hidden p-6 gap-6">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <div className="flex items-center gap-3">
               <button 
                  onClick={() => router.back()}
                  className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-[#234E70]"
                >
                  <FiArrowLeft size={20} />
                </button>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase leading-none">Management</h1>
            </div>
            <p className="text-slate-400 text-[10px] font-black mt-1.5 ml-11 uppercase tracking-[0.2em] italic">Audit & Certification Archives</p>
        </div>

        <Link
          href="/admin/audit-certification/add"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transition-all transform hover:scale-[1.02]"
        >
          <FiPlus size={18} /> Add Document
        </Link>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white p-2 rounded-[1.5rem] border border-slate-100 flex items-center gap-1 shadow-sm overflow-x-auto no-scrollbar">
        {TABS.map((tab) => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                    whitespace-nowrap flex items-center gap-2 px-5 py-2.5 rounded-[1.1rem] text-[9px] font-black uppercase tracking-widest transition-all
                    ${activeTab === tab.id 
                        ? "bg-slate-900 text-white shadow-lg" 
                        : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"}
                `}
            >
                {tab.icon}
                {tab.label || tab.id}
            </button>
        ))}
      </div>

      {/* Table Content */}
      <div className="flex-1 bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto admin-scrollbar">
          <table className="w-full text-left border-separate border-spacing-0">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-50/80 backdrop-blur-md">
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Document Information</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-center">Reference</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-center">Date Added</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {records.length > 0 ? (
                records.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 text-[#0097B2] rounded-xl flex items-center justify-center shrink-0 border border-blue-100">
                           <FiFileText size={18} />
                        </div>
                        <div>
                          <span className="text-sm font-black text-slate-700 tracking-tight group-hover:text-[#234E70] transition-colors line-clamp-1">
                              {r.category === "Utilization Statements" ? r.title : `${r.category} ${r.year || ""}`}
                          </span>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-0.5">{r.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                       {r.year ? (
                        <span className="px-3 py-1 bg-slate-100 rounded-full text-[9px] font-black text-slate-600 uppercase tracking-tighter">
                            {r.year}
                        </span>
                       ) : (
                        <span className="text-slate-300 font-black text-[10px] italic">Current</span>
                       )}
                    </td>
                    <td className="px-8 py-5 text-center">
                        <div className="flex flex-col items-center gap-0.5">
                            <span className="text-[11px] font-black text-slate-600">{new Date(r.created_at).toLocaleDateString()}</span>
                            <span className="text-[9px] text-slate-300 font-bold uppercase">{r.author}</span>
                        </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                       <div className="flex items-center justify-end gap-2 text-right">
                        <a
                          href={r.pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 text-slate-400 hover:text-[#0097B2] hover:bg-blue-50 rounded-xl transition-all"
                        >
                          <FiEye size={18} />
                        </a>
                        <Link
                          href={`/admin/audit-certification/edit/${r.id}`}
                          className="p-2.5 text-slate-400 hover:text-[#234E70] hover:bg-slate-100 rounded-xl transition-all"
                        >
                          <FiEdit size={18} />
                        </Link>
                        <button
                          onClick={() => deleteRecord(r.id)}
                          className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-30">
                       <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 border border-slate-100">
                           <FiFileText size={32} />
                       </div>
                       <p className="text-slate-400 font-black text-xs uppercase tracking-[0.2em]">No Records Found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Simplified Footer */}
        <div className="px-8 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest">
            <span>Archive Index</span>
            <span>{records.length} Documents {activeTab !== 'all' ? `in ${activeTab}` : 'Total'}</span>
        </div>
      </div>
    </div>
  );
}
