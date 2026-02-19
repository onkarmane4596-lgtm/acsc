"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiImage, FiUploadCloud, FiCalendar, FiType, FiArrowLeft, FiPlusCircle, FiActivity, FiInfo, FiCheck, FiX, FiTag } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function AddActivityPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    year: "",
    activity_type: "",
    custom_activity: "",
    activity_date: new Date().toISOString().split('T')[0],
    author: "Admin",
  });

  const [years, setYears] = useState([]);
  const [activityTypes, setActivityTypes] = useState([]);

  useEffect(() => {
    // Generate Years
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
    setForm(prev => ({ ...prev, year: `${currentYear}-${currentYear + 1}` }));

    // Fetch Activity Types
    fetchActivityTypes();
  }, []);

  const fetchActivityTypes = async () => {
    try {
      const res = await fetch("/api/admin/activities/types");
      const result = await res.json();
      if (result.success) {
        setActivityTypes(result.data);
        if (result.data.length > 0) {
            setForm(prev => ({ ...prev, activity_type: result.data[0] }));
        }
      }
    } catch (error) {
      console.log("Types fetch failed");
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        Swal.fire("Invalid File", "Please upload an image file", "warning");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        Swal.fire("File Too Large", "Image size should be less than 5MB", "warning");
        return;
      }
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const saveActivity = async () => {
    const finalType = form.activity_type === "Other" ? form.custom_activity : form.activity_type;

    if (!form.name || !form.year || !finalType || !form.activity_date || !photo) {
      Swal.fire("Missing Fields", "Please provide all required fields including photo", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("year", form.year);
    fd.append("activity_type", finalType);
    fd.append("activity_date", form.activity_date);
    fd.append("author", form.author);
    fd.append("photo", photo);

    setLoading(true);

    try {
      const res = await fetch("/api/admin/activities", {
        method: "POST",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Success!", text: "Activity added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/activities/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add Activity", "error");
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
                            <FiActivity size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add Activity</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Record Institutional Milestones</p>
                </div>
                <Link href="/admin/activities/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to List
                </Link>
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Panel: Photo Dropzone (40%) */}
                <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                    <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                        <FiInfo size={10} className="text-[#0097B2]" />
                        <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Event Coverage Image</span>
                    </div>

                    <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Activity Highlight Photo</label>
                    
                    <div 
                        className={`
                            relative flex-1 max-h-[340px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${preview ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                        `}
                        onClick={() => document.getElementById('photo-input').click()}
                    >
                        <input id="photo-input" type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                        
                        {preview ? (
                            <div className="w-full h-full p-2 animate-in zoom-in duration-300">
                                <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-lg text-nowrap">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <p className="text-white text-[10px] font-black uppercase tracking-widest">Change Photo</p>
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
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">JPG or PNG (Max 5MB)</p>
                                </div>
                                <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Select Image</button>
                            </div>
                        )}

                        {preview && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setPhoto(null); setPreview(null); }}
                                className="absolute bottom-6 right-6 p-2.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors shadow-lg z-10"
                            >
                                <FiX size={16} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Panel: Form Fields (60%) */}
                <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-5">
                    
                    {/* Activity Title */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiType className="text-[#0097B2]" /> Activity / Achievement Name *
                        </label>
                        <input
                            required
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="e.g. Inter-College Sports Meet Winners"
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        />
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiActivity className="text-[#0097B2]" /> Category *
                            </label>
                            <select
                                required
                                value={form.activity_type}
                                onChange={(e) => setForm({ ...form, activity_type: e.target.value })}
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                            >
                                {activityTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                <option value="Other">Other Category</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiCalendar className="text-[#0097B2]" /> Session *
                            </label>
                            <select
                                required
                                value={form.year}
                                onChange={(e) => setForm({ ...form, year: e.target.value })}
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                            >
                                {years.map(y => <option key={y} value={y}>{y}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Custom Category (Conditional) */}
                    {form.activity_type === "Other" && (
                        <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                             <label className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest mb-1">
                                <FiTag /> Specific Activity Category
                            </label>
                            <input
                                type="text"
                                value={form.custom_activity}
                                onChange={(e) => setForm({ ...form, custom_activity: e.target.value })}
                                placeholder="Enter category..."
                                className="w-full bg-blue-50/30 border-2 border-[#0097B2]/20 focus:bg-white focus:border-[#0097B2]/50 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>
                    )}

                    {/* Activity Date */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiCalendar className="text-[#0097B2]" /> Event Date *
                        </label>
                        <input
                            required
                            type="date"
                            value={form.activity_date}
                            onChange={(e) => setForm({ ...form, activity_date: e.target.value })}
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        />
                    </div>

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
                            onClick={saveActivity}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Save Activity Record
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
