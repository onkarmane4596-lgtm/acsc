"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { 
  FiPlus, 
  FiSearch, 
  FiEdit, 
  FiTrash2, 
  FiImage, 
  FiLoader,
  FiEye
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function ManageHomeSliderPage() {
  const { setLoading: setGlobalLoading } = useLoading();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {
      const res = await fetch("/api/admin/home-slider");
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

  const deleteSlider = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This image will be removed from the home slider",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      setGlobalLoading(true);
      try {
        const res = await fetch(`/api/admin/home-slider/${id}`, { method: "DELETE" });
        if (res.ok) {
          setGlobalLoading(false);
          Swal.fire("Deleted!", "Slider has been removed.", "success");
          fetchSliders();
        } else {
          const err = await res.json();
          setGlobalLoading(false);
          Swal.fire("Error", err.error || "Failed to delete slider", "error");
        }
      } catch (error) {
        setGlobalLoading(false);
        Swal.fire("Error", "Connection failed", "error");
      }
    }
  };

  const filteredItems = items.filter(item => {
    return (item.title || "").toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="h-full bg-slate-50 p-4 md:p-6 overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto w-full space-y-4 flex flex-col h-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-[#234E70] text-white rounded-lg shadow-md">
                  <FiImage size={20} />
               </div>
               <div>
                 <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase">Manage Home Page Slider</h1>
                 <p className="text-slate-500 font-bold text-[10px] uppercase tracking-wider">Control homepage banner images</p>
               </div>
            </div>
            <div className="hidden md:block px-4 py-2 bg-slate-100/50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Sliders</span>
                <p className="text-lg font-black text-[#234E70] leading-none">{items.length}</p>
            </div>
          </div>
          <Link
            href="/admin/home-slider/add"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-blue-200 transition-all hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-95 text-[10px] uppercase tracking-widest gap-2"
          >
            <FiPlus size={14} />
            Add Slider
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-3 items-center flex-shrink-0">
            <div className="relative flex-1 w-full text-[12px] font-semibold text-slate-600">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input
                type="text"
                placeholder="Search slider by title..."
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
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-16">Sr No</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-48">Preview</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Slider Title</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Added On</th>
                   <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-32 text-center">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {loading ? (
                   <tr>
                     <td colSpan="5" className="p-10 text-center">
                       <FiLoader className="inline animate-spin text-[#0097B2] mr-2" />
                       <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Loading Sliders...</span>
                     </td>
                   </tr>
                 ) : filteredItems.length > 0 ? (
                    filteredItems.map((item, index) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="p-4 text-xs font-bold text-slate-500">{index + 1}</td>
                        <td className="p-4">
                          <div className="w-32 h-16 rounded-lg overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                             <img 
                               src={item.image_path} 
                               alt="Slider" 
                               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                               onError={(e) => { e.target.src = "https://via.placeholder.com/200x100?text=No+Image"; }}
                             />
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="text-xs font-black text-slate-700 uppercase tracking-tight">{item.title}</p>
                        </td>
                        <td className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {item.created_at ? new Date(item.created_at).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }) : "-"}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <Link 
                              href={`/admin/home-slider/edit/${item.id}`} 
                              className="p-2 text-amber-500 bg-amber-50 rounded-lg hover:bg-amber-500 hover:text-white transition-all shadow-sm"
                              title="Edit"
                            >
                              <FiEdit size={14} />
                            </Link>
                            <a 
                              href={item.image_path}
                              target="_blank"
                              className="p-2 text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-500 hover:text-white transition-all shadow-sm"
                              title="View Full"
                            >
                              <FiEye size={14} />
                            </a>
                            <button 
                              onClick={() => deleteSlider(item.id)}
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
                      <td colSpan="5" className="p-10 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <FiImage className="text-slate-200 mb-2" size={32} />
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">No slider images found</span>
                        </div>
                      </td>
                    </tr>
                  )}
               </tbody>
             </table>
           </div>
           
           <div className="p-3 border-t border-slate-100 bg-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Showing {filteredItems.length} sliders</span>
              <span>Banner images are used on the homepage</span>
           </div>
        </div>
      </div>
    </div>
  );
}
