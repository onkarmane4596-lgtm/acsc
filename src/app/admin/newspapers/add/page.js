"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiImage, FiFileText, FiUploadCloud, FiCalendar, FiType, FiArrowLeft, FiPlusCircle, FiInfo, FiCheck, FiX } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function AddNewspaperPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [uploadType, setUploadType] = useState("pdf");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    title: "",
    news_date: new Date().toISOString().split("T")[0],
    author: "Admin",
  });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 20 * 1024 * 1024) {
        Swal.fire("File Too Large", "File size should be less than 20MB", "warning");
        return;
      }
      setFile(selectedFile);
      if (selectedFile.type.startsWith("image/")) {
        setPreview(URL.createObjectURL(selectedFile));
        setUploadType("image");
      } else {
        setPreview(null);
        setUploadType("pdf");
      }
    }
  };

  const saveNewspaper = async () => {
    if (!form.title || !form.news_date || !file) {
      Swal.fire("Missing Fields", "Please provide all required fields", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("news_date", form.news_date);
    fd.append("author", form.author);
    fd.append("file", file);

    setLoading(true);

    try {
      const res = await fetch("/api/admin/newspapers", { method: "POST", body: fd });
      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Added!", text: "Newspaper added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/newspapers/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add newspaper", "error");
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
                            <FiPlusCircle size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">News Archives</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Daily Newspaper Upload</p>
                </div>
                <Link href="/admin/newspapers/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to List
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Panel: File Dropzone (45%) */}
                <div className="md:w-[45%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                        <FiInfo size={10} className="text-[#0097B2]" />
                        <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Support PDF & Images</span>
                    </div>

                    <div className="flex p-1 bg-white rounded-2xl border border-slate-200 shadow-sm mb-6">
                        <button
                          onClick={() => { setUploadType("pdf"); setFile(null); setPreview(null); }}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${uploadType === "pdf" ? "bg-[#234E70] text-white shadow-lg shadow-[#234E70]/20" : "text-slate-400"}`}
                        >
                          <FiFileText size={14} /> PDF
                        </button>
                        <button
                          onClick={() => { setUploadType("image"); setFile(null); setPreview(null); }}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${uploadType === "image" ? "bg-[#0097B2] text-white shadow-lg shadow-[#0097B2]/20" : "text-slate-400"}`}
                        >
                          <FiImage size={14} /> Image
                        </button>
                    </div>

                    <div 
                        className={`
                            relative flex-1 max-h-[350px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${file ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                        `}
                        onClick={() => document.getElementById(uploadType === 'image' ? 'imageInput' : 'pdfInput').click()}
                    >
                        {uploadType === "image" ? (
                            preview ? (
                                <div className="w-full h-full p-2 animate-in zoom-in duration-300">
                                    <img src={preview} alt="Paper Clipping" className="w-full h-full object-contain rounded-[2rem]" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <p className="text-white text-[10px] font-black uppercase tracking-widest text-nowrap">Change Image</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-6 space-y-4">
                                    <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                        <FiUploadCloud size={32} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-slate-700">Paper Image</p>
                                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">Scan or Clipping (Max 10MB)</p>
                                    </div>
                                    <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse</button>
                                </div>
                            )
                        ) : (
                            <div className="text-center p-6 space-y-4">
                                {file ? (
                                    <div className="animate-in zoom-in duration-300">
                                        <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm text-nowrap">
                                            <FiCheck size={36} />
                                        </div>
                                        <p className="text-xs font-black text-[#234E70] line-clamp-2 px-4 mb-2">{file.name}</p>
                                        <div className="inline-flex py-1 px-3 bg-slate-100 rounded-full text-[9px] font-black text-slate-500 uppercase">
                                            {(file.size / (1024 * 1024)).toFixed(2)} MB PDF
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                            <FiUploadCloud size={32} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-slate-700">Full PDF Paper</p>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">E-Paper File (Max 20MB)</p>
                                        </div>
                                        <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse</button>
                                    </>
                                )}
                            </div>
                        )}
                        <input id="imageInput" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                        <input id="pdfInput" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                    </div>
                </div>

                {/* Right Panel: Form Fields (55%) */}
                <div className="md:w-[55%] p-10 flex flex-col justify-center space-y-6">
                    
                    <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiType className="text-[#0097B2]" /> Publication Title *
                            </label>
                            <input
                                required
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="e.g. Lokmat Nagpur Edition"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiCalendar className="text-[#0097B2]" /> Publication Date *
                            </label>
                            <input
                                type="date"
                                value={form.news_date}
                                onChange={(e) => setForm({ ...form, news_date: e.target.value })}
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
                            onClick={saveNewspaper}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Archive Paper
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
