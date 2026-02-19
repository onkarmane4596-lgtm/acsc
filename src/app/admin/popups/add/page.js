"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiUploadCloud, FiType, FiArrowLeft, FiLayers, FiCheckCircle, FiXCircle, FiInfo, FiCheck, FiX } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function AddPopupPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState("");
  const [isActive, setIsActive] = useState(true);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        Swal.fire("File Too Large", "Image size should be less than 5MB", "warning");
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const savePopup = async () => {
    if (!title || !image) {
      Swal.fire("Missing Fields", "Please provide a title and select an image", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", title);
    fd.append("is_active", isActive ? "true" : "false");
    fd.append("author", "Admin");
    fd.append("image", image);

    setLoading(true);
    try {
      const res = await fetch("/api/admin/popups", { method: "POST", body: fd });
      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Created!", text: "Popup banner added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/popups/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add popup", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] bg-[#F0F4F8] flex items-center justify-center p-6 overflow-hidden">
        <div className="max-w-4xl w-full flex flex-col h-full max-h-[550px]">
            
            {/* Minimal Header */}
            <div className="flex items-end justify-between mb-4 px-2">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                            <FiLayers size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Popup Banner</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Promotional Alerts Manager</p>
                </div>
                <Link href="/admin/popups/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to List
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Panel: Image Dropzone (45%) */}
                <div className="md:w-[45%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                        <FiInfo size={10} className="text-[#0097B2]" />
                        <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Square/Portrait recommended</span>
                    </div>

                    <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Banner Design</label>
                    
                    <div 
                        className={`
                            relative flex-1 max-h-[350px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${preview ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                        `}
                        onClick={() => document.getElementById('imageInput').click()}
                    >
                        <input id="imageInput" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                        
                        {preview ? (
                            <div className="w-full h-full p-2 animate-in zoom-in duration-300">
                                <img src={preview} alt="Popup" className="w-full h-full object-contain rounded-[2rem]" />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <p className="text-white text-[10px] font-black uppercase tracking-widest text-nowrap">Replace Graphic</p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center p-6 space-y-4">
                                <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                    <FiUploadCloud size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-slate-700">Select Artwork</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">High-Res PNG/JPG (Max 5MB)</p>
                                </div>
                                <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Choose File</button>
                            </div>
                        )}

                        {preview && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setImage(null); setPreview(null); }}
                                className="absolute bottom-4 p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors shadow-lg"
                            >
                                <FiX size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Panel: Form Fields (55%) */}
                <div className="md:w-[55%] p-10 flex flex-col justify-center space-y-6">
                    
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiType className="text-[#0097B2]" /> Campaign Title *
                        </label>
                        <input
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Admission Open 2026-27"
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block text-center">Initial Visibility Status</label>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsActive(true)}
                                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2
                                  ${isActive 
                                    ? "bg-emerald-50 text-emerald-600 border-emerald-200 shadow-sm" 
                                    : "bg-slate-50 text-slate-400 border-transparent hover:bg-slate-100"}`}
                            >
                                <FiCheckCircle size={16} />
                                Active
                            </button>
                            <button
                                onClick={() => setIsActive(false)}
                                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2
                                  ${!isActive 
                                    ? "bg-rose-50 text-rose-600 border-rose-200 shadow-sm" 
                                    : "bg-slate-50 text-slate-400 border-transparent hover:bg-slate-100"}`}
                            >
                                <FiXCircle size={16} />
                                Inactive
                            </button>
                        </div>
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-6 flex gap-4">
                        <button
                            onClick={() => router.back()}
                            type="button"
                            className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm"
                        >
                            Discard
                        </button>
                        <button
                            onClick={savePopup}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Add Banner
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
