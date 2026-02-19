"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiFileText, FiUploadCloud, FiCalendar, FiArrowLeft, FiInfo, FiCheck, FiX, FiShield, FiLayers } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function AddIQACMinutePage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    type: "Minutes of IQAC",
    year: "",
    author: "Admin",
  });

  const [years, setYears] = useState([]);

  useEffect(() => {
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
    setForm(prev => ({ ...prev, year: `${currentYear}-${currentYear + 1}` }));
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        Swal.fire("Invalid File", "Please upload a PDF file only", "warning");
        return;
      }
      if (selectedFile.size > 20 * 1024 * 1024) {
        Swal.fire("File Too Large", "File size should be less than 20MB", "warning");
        return;
      }
      setFile(selectedFile);
    }
  };

  const saveDocument = async () => {
    if (!form.type || !form.year || !file) {
      Swal.fire("Missing Fields", "Please provide all required fields", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("type", form.type);
    fd.append("year", form.year);
    fd.append("author", form.author);
    fd.append("pdf", file);

    setLoading(true);

    try {
      const res = await fetch("/api/admin/iqac-minutes", {
        method: "POST",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Added!", text: "IQAC Document added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/iqac-minutes/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add Document", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] bg-[#F0F4F8] flex items-center justify-center p-6 overflow-hidden">
        <div className="max-w-5xl w-full flex flex-col h-full max-h-[600px]">
            
            {/* Minimal Header */}
            <div className="flex items-end justify-between mb-4 px-2">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                            <FiShield size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add IQAC Document</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Internal Quality Assurance Cell</p>
                </div>
                <Link href="/admin/iqac-minutes/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to Manage
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Panel: PDF Dropzone (40%) */}
                <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                        <FiInfo size={10} className="text-[#0097B2]" />
                        <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Official IQAC Record</span>
                    </div>

                    <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Document Upload (PDF)</label>
                    
                    <div 
                        className={`
                            relative flex-1 max-h-[300px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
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
                                <div className="inline-flex py-1 px-3 bg-slate-100 rounded-full text-[9px] font-black text-slate-500 uppercase">
                                    {(file.size / (1024 * 1024)).toFixed(2)} MB PDF
                                </div>
                            </div>
                        ) : (
                            <div className="text-center p-6 space-y-4">
                                <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                    <FiUploadCloud size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-slate-700">Drop PDF Here</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">Maximum file size: 20MB</p>
                                </div>
                                <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse Files</button>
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

                {/* Right Panel: Form Fields (60%) */}
                <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-6">
                    
                    {/* Document Type Selection */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiLayers className="text-[#0097B2]" /> 1. Select Report Type *
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            {["Minutes of IQAC", "Action Taken Reports"].map((t) => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setForm({ ...form, type: t })}
                                    className={`
                                        p-4 rounded-2xl border-2 transition-all font-black text-[10px] uppercase tracking-widest text-center
                                        ${form.type === t 
                                            ? "border-[#0097B2] bg-blue-50 text-[#234E70] shadow-md shadow-blue-100/50" 
                                            : "border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200"}
                                    `}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Academic Year Selection */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiCalendar className="text-[#0097B2]" /> 2. Academic Year *
                        </label>
                        <select
                            required
                            value={form.year}
                            onChange={(e) => setForm({ ...form, year: e.target.value })}
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                        >
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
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
                            onClick={saveDocument}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Save Document
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
