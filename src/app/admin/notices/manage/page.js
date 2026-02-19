"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { 
  FiPlus, 
  FiSearch, 
  FiEdit, 
  FiCopy, 
  FiTrash2, 
  FiBell, 
  FiFilter,
  FiLoader,
  FiFileText,
  FiImage,
  FiDownload,
  FiEye
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function ManageNoticesPage() {
  const { setLoading: setGlobalLoading } = useLoading();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await fetch("/api/admin/notices");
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

  const deleteItem = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This notice will be permanently deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      setGlobalLoading(true);
      try {
        const res = await fetch(`/api/admin/notices/${id}`, { method: "DELETE" });
        if (res.ok) {
          setGlobalLoading(false);
          Swal.fire("Deleted!", "Notice has been deleted.", "success");
          fetchNotices();
        } else {
          setGlobalLoading(false);
          Swal.fire("Error", "Failed to delete notice", "error");
        }
      } catch (error) {
        setGlobalLoading(false);
        Swal.fire("Error", "Connection failed", "error");
      }
    }
  };

  const copyItem = async (item) => {
     // Mock duplication or copy to clipboard
     // For now, let's copy the title to clipboard as a placeholder or duplicate API if available
     // Assuming Duplicate feature not fully ready backend-side, but UI requested.
     // We'll just show a success message relative to UI interaction
     Swal.fire({
        title: "Duplicate?",
        text: "This would create a copy of the notice (Feature in progress)",
        icon: "info"
     });
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = (item.title || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterCategory === "All" || item.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="h-full bg-slate-50 p-4 md:p-6 overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto w-full space-y-4 flex flex-col h-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-[#234E70] text-white rounded-lg shadow-md">
                  <FiBell size={20} />
               </div>
               <div>
                 <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase">Manage Notices</h1>
                 <p className="text-slate-500 font-bold text-[10px] uppercase tracking-wider">View and manage all circulars</p>
               </div>
            </div>
            <div className="hidden md:block px-4 py-2 bg-slate-100/50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Notices</span>
                <p className="text-lg font-black text-[#234E70] leading-none">{items.length}</p>
            </div>
          </div>
          <Link
            href="/admin/notices/add"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-blue-200 transition-all hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-95 text-[10px] uppercase tracking-widest gap-2"
          >
            <FiPlus size={14} />
            Add Notice
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-3 items-center flex-shrink-0">
            <div className="relative flex-1 w-full">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input
                type="text"
                placeholder="Search notices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0097B2] font-semibold text-slate-600 text-xs"
              />
            </div>
            <div className="flex items-center gap-2">
               <FiFilter className="text-slate-400" size={14} />
               <select
                 value={filterCategory}
                 onChange={(e) => setFilterCategory(e.target.value)}
                 className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0097B2] font-bold text-slate-600 text-xs cursor-pointer"
               >
                 <option value="All">All Categories</option>
                 <option value="Academic">Academic</option>
                 <option value="General">General</option>
                 <option value="Sports">Sports</option>
                 <option value="Scholarship">Scholarship</option>
                 <option value="Cultural">Cultural</option>
                 <option value="Fees">Fees</option>
                 <option value="Workshop">Workshop</option>
               </select>
            </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-[24px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col flex-1 min-h-0">
           
           <div className="overflow-auto admin-scrollbar flex-1">
             <table className="w-full text-left border-collapse">
               <thead className="bg-slate-50 sticky top-0 z-10">
                 <tr>

                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-16">Sr No</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Title</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Category</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Files</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Author</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Added On</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Updated On</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-32">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {loading ? (
                   <tr>
                     <td colSpan="7" className="p-10 text-center">
                       <FiLoader className="inline animate-spin text-[#0097B2] mr-2" />
                       <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Loading...</span>
                     </td>
                   </tr>
                 ) : filteredItems.length > 0 ? (
                    filteredItems.map((item, index) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">

                        <td className="p-4 text-xs font-bold text-slate-500">{index + 1}</td>
                        <td className="p-4">
                          <p className="text-xs font-bold text-slate-700 line-clamp-1 max-w-[200px]">{item.title}</p>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-1 rounded-md text-[10px] font-black bg-slate-100 text-slate-500 uppercase tracking-wider border border-slate-200">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            {item.pdf_path && (
                              <a href={item.pdf_path} target="_blank" className="text-red-500 p-1.5 bg-red-50 rounded-md hover:scale-110 transition-transform">
                                <FiFileText size={14} />
                              </a>
                            )}
                            {item.image_path && (
                              <a href={item.image_path} target="_blank" className="text-blue-500 p-1.5 bg-blue-50 rounded-md hover:scale-110 transition-transform">
                                <FiImage size={14} />
                              </a>
                            )}
                            {!item.pdf_path && !item.image_path && (
                              <span className="text-[10px] text-slate-300 italic">None</span>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-xs font-semibold text-slate-500">{item.author || "Admin"}</td>
                        <td className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {item.created_at ? new Date(item.created_at).toLocaleDateString() : "-"}
                        </td>
                        <td className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {item.updated_at ? new Date(item.updated_at).toLocaleDateString() : (item.created_at ? new Date(item.created_at).toLocaleDateString() : "-")}
                        </td>
                        <td className="p-4 sticky right-0 bg-white group-hover:bg-slate-50/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <Link 
                              href={`/admin/notices/edit/${item.id}`} 
                              className="p-2 text-amber-500 bg-amber-50 rounded-lg hover:bg-amber-500 hover:text-white transition-all shadow-sm"
                              title="Edit"
                            >
                              <FiEdit size={14} />
                            </Link>
                            <a 
                              href={item.pdf_path || item.image_path || "#"}
                              target="_blank"
                              className={`p-2 text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-500 hover:text-white transition-all shadow-sm ${!item.pdf_path && !item.image_path ? 'opacity-50 pointer-events-none' : ''}`}
                              title="View"
                            >
                              <FiEye size={14} />
                            </a>
                            <button 
                              onClick={() => deleteItem(item.id)}
                              className="p-2 text-red-500 bg-red-50 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                              title="Delete"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="p-10 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <FiBell className="text-slate-200 mb-2" size={32} />
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">No notices found</span>
                        </div>
                      </td>
                    </tr>
                  )}
               </tbody>
             </table>
           </div>
           
           <div className="p-3 border-t border-slate-100 bg-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Showing {filteredItems.length} records</span>
              <span>Page 1 of 1</span>
           </div>
        </div>
      </div>
    </div>
  );
}
