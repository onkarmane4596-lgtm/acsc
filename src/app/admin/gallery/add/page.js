"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiUploadCloud, FiCalendar, FiType, FiArrowLeft, FiCamera, FiInfo, FiTag, FiCheck, FiX, FiActivity } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

const EVENT_OPTIONS = [
  "Annual Gatherings",
  "Sports Day",
  "Cultural Program",
  "Workshop",
  "Seminar",
  "Republic Day",
  "Independence Day",
  "Prize Distribution",
  "Guest Lecture",
  "Farewell Party",
  "Other"
];

export default function AddGalleryPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [customEvent, setCustomEvent] = useState("");

  const [form, setForm] = useState({
    academic_year: "2025-2026",
    event_name: "Annual Gatherings",
    author: "Admin",
  });

  const academicYears = [];
  const startYear = 2022;
  for (let i = 0; i < 11; i++) {
    const year = startYear + i;
    academicYears.push(`${year}-${year + 1}`);
  }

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

  const savePhoto = async () => {
    const finalEventName = form.event_name === "Other" ? customEvent : form.event_name;
    if (!finalEventName || !image) {
      Swal.fire("Missing Fields", "Please provide event name and select an image", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", finalEventName);
    fd.append("academic_year", form.academic_year);
    fd.append("event_name", finalEventName);
    fd.append("author", form.author || "Admin");
    fd.append("image", image);

    setLoading(true);
    try {
      const res = await fetch("/api/admin/gallery", { method: "POST", body: fd });
      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Added!", text: "Photo added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/gallery/manage");
      } else {
        const err = await res.json();
        setLoading(false);
        Swal.fire("Error", err.error || "Failed to add photo", "error");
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
                            <FiCamera size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Global Gallery</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Archive Campus Memories</p>
                </div>
                <Link href="/admin/gallery/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to Gallery
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Panel: Image Dropzone (45%) */}
                <div className="md:w-[45%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                        <FiInfo size={10} className="text-[#0097B2]" />
                        <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">HD Photos Preferred</span>
                    </div>

                    <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Event Photograph</label>
                    
                    <div 
                        className={`
                            relative flex-1 max-h-[340px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${preview ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                        `}
                        onClick={() => document.getElementById('image-input').click()}
                    >
                        <input id="image-input" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                        
                        {preview ? (
                            <div className="w-full h-full p-2 animate-in zoom-in duration-300">
                                <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-lg">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <p className="text-white text-[10px] font-black uppercase tracking-widest">Replace Photo</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center p-6 space-y-4">
                                <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                    <FiUploadCloud size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-slate-700">Drop Image Here</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">JPG, PNG or WEBP (Max 5MB)</p>
                                </div>
                                <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse Gallery</button>
                            </div>
                        )}

                        {preview && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setImage(null); setPreview(null); }}
                                className="absolute bottom-6 right-6 p-2.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors shadow-lg z-10"
                            >
                                <FiX size={16} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Panel: Form Fields (55%) */}
                <div className="md:w-[55%] p-10 flex flex-col justify-center space-y-6">
                    
                    {/* Academic Year Selection */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiCalendar className="text-[#0097B2]" /> Academic Session *
                        </label>
                        <select
                            required
                            value={form.academic_year}
                            onChange={(e) => setForm({ ...form, academic_year: e.target.value })}
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                        >
                            {academicYears.map(year => <option key={year} value={year}>{year}</option>)}
                        </select>
                    </div>

                    {/* Event Selection */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiActivity className="text-[#0097B2]" /> Event Category *
                        </label>
                        <select
                            required
                            value={form.event_name}
                            onChange={(e) => setForm({ ...form, event_name: e.target.value })}
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                        >
                            {EVENT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                    </div>

                    {/* Custom Event Name (Conditional) */}
                    {form.event_name === "Other" && (
                        <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                            <label className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest mb-1">
                                <FiTag /> Custom Event Title
                            </label>
                            <input
                                type="text"
                                value={customEvent}
                                onChange={(e) => setCustomEvent(e.target.value)}
                                placeholder="Enter specific occasion name..."
                                className="w-full bg-blue-50/30 border-2 border-[#0097B2]/20 focus:bg-white focus:border-[#0097B2]/50 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>
                    )}

                    {/* Submit Actions */}
                    <div className="pt-4 flex gap-4">
                        <button
                            onClick={() => router.back()}
                            type="button"
                            className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={savePhoto}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Upload to Gallery
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
