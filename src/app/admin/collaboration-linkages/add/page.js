"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiFileText, FiUploadCloud, FiClock, FiArrowLeft, FiCheck, FiX, FiShield, FiType } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function AddCollaborationPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    title: "",
    period: "",
    author: "Admin",
  });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        Swal.fire("Invalid File", "Please upload a PDF file only", "warning");
        return;
      }
      setFile(selectedFile);
    }
  };

  const saveCollaboration = async () => {
    if (!form.title || !form.period || !file) {
      Swal.fire("Missing Fields", "Please provide title, period, and PDF", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("period", form.period);
    fd.append("author", form.author);
    fd.append("pdf", file);

    setLoading(true);

    try {
      const res = await fetch("/api/admin/collaboration-linkages", {
        method: "POST",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Added!", text: "Collaboration added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/collaboration-linkages/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add record", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] bg-[#F0F4F8] flex items-center justify-center p-6 overflow-hidden">
        <div className="max-w-5xl w-full flex flex-col h-full max-h-[600px]">
            
            {/* Header */}
            <div className="flex items-end justify-between mb-6 px-2">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                            <FiShield size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add Collaboration</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Collaboration & Linkages Archive</p>
                </div>
                <Link href="/admin/collaboration-linkages/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to Manage
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* PDF Side (40%) */}
                <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Document Upload (PDF)</label>
                    
                    <div 
                        className={`
                            relative h-full max-h-[350px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${file ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                        `}
                        onClick={() => document.getElementById('pdf-input').click()}
                    >
                        <input id="pdf-input" type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
                        
                        {file ? (
                            <div className="text-center p-6 animate-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
                                    <FiCheck size={36} />
                                </div>
                                <p className="text-xs font-black text-[#234E70] line-clamp-2 px-4 mb-2">{file.name}</p>
                            </div>
                        ) : (
                            <div className="text-center p-6 space-y-4">
                                <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                    <FiUploadCloud size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-slate-700">Drop PDF File</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">Maximum size: 20MB</p>
                                </div>
                            </div>
                        )}

                        {file && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                className="absolute bottom-4 p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors shadow-lg"
                            >
                                <FiX size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Form Side (60%) */}
                <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-8">
                    
                    <div className="space-y-6">
                        {/* Title Input */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiType className="text-[#0097B2]" /> Collaboration Title *
                            </label>
                            <input
                                required
                                type="text"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="e.g. MoU with ABC Industry"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>

                        {/* Period Input */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiClock className="text-[#0097B2]" /> Period / Duration *
                            </label>
                            <input
                                required
                                type="text"
                                value={form.period}
                                onChange={(e) => setForm({ ...form, period: e.target.value })}
                                placeholder="e.g. 2025-2026 or 5 Years"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-6 flex gap-4">
                        <button
                            onClick={() => router.back()}
                            type="button"
                            className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={saveCollaboration}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Save Record
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
