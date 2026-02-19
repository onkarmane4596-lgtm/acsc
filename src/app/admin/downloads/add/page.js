"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiFileText, FiUploadCloud, FiType, FiArrowLeft, FiInfo, FiCheck, FiX, FiDownload } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function AddDownloadPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");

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

  const saveDownload = async () => {
    if (!name || !file) {
      Swal.fire("Missing Fields", "Please provide name and file", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("name", name);
    fd.append("pdf", file);
    fd.append("author", "Admin");

    setLoading(true);

    try {
      const res = await fetch("/api/admin/downloads", {
        method: "POST",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Added!", text: "Download material added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/downloads/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add download", "error");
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
                            <FiDownload size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add Download</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Public Resource Repository</p>
                </div>
                <Link href="/admin/downloads/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to Manage
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Panel: PDF Dropzone (45%) */}
                <div className="md:w-[45%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                        <FiInfo size={10} className="text-[#0097B2]" />
                        <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Public Format PDF</span>
                    </div>

                    <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Resource Document</label>
                    
                    <div 
                        className={`
                            relative flex-1 max-h-[340px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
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
                                    <p className="text-sm font-black text-slate-700">Drop PDF File</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">Maximum file size: 20MB</p>
                                </div>
                                <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse Documents</button>
                            </div>
                        )}

                        {file && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                className="absolute bottom-6 right-6 p-2.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors shadow-lg z-10"
                            >
                                <FiX size={16} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Panel: Form Fields (55%) */}
                <div className="md:w-[55%] p-10 flex flex-col justify-center space-y-8">
                    
                    {/* Document Name */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiType className="text-[#0097B2]" /> Resource Display Name *
                        </label>
                        <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Academic Prospectus 2026-27"
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        />
                        <div className="flex gap-2">
                             <div className="px-3 py-1 bg-blue-50 text-[8px] font-black text-[#0097B2] rounded-full uppercase">Global Access</div>
                             <div className="px-3 py-1 bg-slate-50 text-[8px] font-black text-slate-400 rounded-full uppercase">Admin Verified</div>
                        </div>
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-8 flex gap-4">
                        <button
                            onClick={() => router.back()}
                            type="button"
                            className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={saveDownload}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Publish to Repository
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
