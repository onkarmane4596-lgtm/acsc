"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { 
  FiPlus, 
  FiSearch, 
  FiEdit, 
  FiTrash2, 
  FiLayers, 
  FiLoader,
  FiEye,
  FiCheckCircle,
  FiXCircle,
  FiToggleLeft,
  FiToggleRight
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function ManagePopupsPage() {
  const { setLoading: setGlobalLoading } = useLoading();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchPopups();
  }, []);

  const fetchPopups = async () => {
    try {
      const res = await fetch("/api/admin/popups");
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      setGlobalLoading(true);
      const res = await fetch(`/api/admin/popups/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: !currentStatus })
      });

      const contentType = res.headers.get("content-type");
      if (res.ok) {
        setItems(items.map(p => p.id === id ? { ...p, is_active: !currentStatus } : p));
        setGlobalLoading(false);
        Swal.fire({
            title: "Updated!",
            text: `Popup is now ${!currentStatus ? 'Active' : 'Inactive'}`,
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
      } else {
        setGlobalLoading(false);
        if (contentType && contentType.includes("application/json")) {
          const err = await res.json();
          Swal.fire("Error", err.error || "Failed to update status", "error");
        } else {
          const text = await res.text();
          console.error("Non-JSON Error Response:", text);
          Swal.fire("Server Error", "Invalid response from server. Check terminal logs.", "error");
        }
      }
    } catch (error) {
      setGlobalLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  const deleteItem = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This popup banner will be permanently deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      setGlobalLoading(true);
      try {
        const res = await fetch(`/api/admin/popups/${id}`, { method: "DELETE" });
        const contentType = res.headers.get("content-type");
        
        if (res.ok) {
          setGlobalLoading(false);
          Swal.fire("Deleted!", "Popup has been removed.", "success");
          fetchPopups();
        } else {
          setGlobalLoading(false);
          if (contentType && contentType.includes("application/json")) {
            const err = await res.json();
            Swal.fire("Error", err.error || "Failed to delete popup", "error");
          } else {
            Swal.fire("Server Error", "Invalid response from server.", "error");
          }
        }
      } catch (error) {
        setGlobalLoading(false);
        Swal.fire("Error", "Connection failed", "error");
      }
    }
  };

  const filteredItems = items.filter(item => 
    (item.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full bg-slate-50 p-4 md:p-6 overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto w-full space-y-4 flex flex-col h-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-[#234E70] text-white rounded-lg shadow-md">
                  <FiLayers size={20} />
               </div>
               <div>
                 <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase">Manage Popups</h1>
                 <p className="text-slate-500 font-bold text-[10px] uppercase tracking-wider">Control homepage promotional banners</p>
               </div>
            </div>
          </div>
          <Link
            href="/admin/popups/add"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-blue-200 transition-all hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-95 text-[10px] uppercase tracking-widest gap-2"
          >
            <FiPlus size={14} />
            Add New Popup
          </Link>
        </div>

        {/* Search */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex-shrink-0">
            <div className="relative w-full">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input
                type="text"
                placeholder="Search popups by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0097B2] font-semibold text-slate-600 text-xs"
              />
            </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-[24px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col flex-1 min-h-0">
           
           <div className="overflow-auto admin-scrollbar flex-1">
             <table className="w-full text-left border-collapse">
               <thead className="bg-slate-50 sticky top-0 z-10">
                 <tr>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-16 text-center">Sr No</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-24">Preview</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Banner Title</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-32 text-center">Status</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-32">Created On</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-40 text-center">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {loading ? (
                   <tr>
                     <td colSpan="6" className="p-10 text-center">
                       <FiLoader className="inline animate-spin text-[#0097B2] mr-2" />
                       <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Loading popups...</span>
                     </td>
                   </tr>
                 ) : filteredItems.length > 0 ? (
                    filteredItems.map((item, index) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="p-4 text-xs font-bold text-slate-500 text-center">{index + 1}</td>
                        <td className="p-4">
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                             <img 
                               src={item.image_path} 
                               alt="Popup" 
                               className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                               onError={(e) => { e.target.src = "https://via.placeholder.com/100?text=No+Img"; }}
                             />
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="text-xs font-black text-slate-700 uppercase tracking-tight line-clamp-1">{item.title}</p>
                        </td>
                        <td className="p-4 text-center">
                          <button 
                            onClick={() => toggleStatus(item.id, item.is_active)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] transition-all border-2
                              ${item.is_active 
                                ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100" 
                                : "bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100"
                              }`}
                          >
                            {item.is_active ? <><FiCheckCircle /> Active</> : <><FiXCircle /> Inactive</>}
                          </button>
                        </td>
                        <td className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                          {item.created_at ? new Date(item.created_at).toLocaleDateString() : "-"}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => toggleStatus(item.id, item.is_active)}
                              className={`p-2 rounded-lg transition-all shadow-sm
                                ${item.is_active ? "text-slate-400 bg-slate-50 hover:bg-slate-200" : "text-emerald-500 bg-emerald-50 hover:bg-emerald-500 hover:text-white"}`}
                              title={item.is_active ? "Deactivate" : "Activate"}
                            >
                              {item.is_active ? <FiToggleRight size={16} /> : <FiToggleLeft size={16} />}
                            </button>
                            <Link 
                              href={`/admin/popups/edit/${item.id}`} 
                              className="p-2 text-amber-500 bg-amber-50 rounded-lg hover:bg-amber-500 hover:text-white transition-all shadow-sm"
                              title="Edit"
                            >
                              <FiEdit size={16} />
                            </Link>
                            <a 
                              href={item.image_path}
                              target="_blank"
                              className="p-2 text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-500 hover:text-white transition-all shadow-sm"
                              title="View Full"
                            >
                              <FiEye size={16} />
                            </a>
                            <button 
                              onClick={() => deleteItem(item.id)}
                              className="p-2 text-red-500 bg-red-50 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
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
                      <td colSpan="6" className="p-10 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <FiLayers className="text-slate-200 mb-2" size={32} />
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">No Popups Found</span>
                        </div>
                      </td>
                    </tr>
                  )}
               </tbody>
             </table>
           </div>
           
           <div className="p-3 border-t border-slate-100 bg-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>{filteredItems.length} Banners Listed</span>
              <span className="text-[#0097B2]">Home Page Popups</span>
           </div>
        </div>
      </div>
    </div>
  );
}
