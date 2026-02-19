"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { 
  FiArrowLeft,
  FiSave,
  FiCalendar,
  FiType,
  FiCamera,
  FiUploadCloud
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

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

export default function EditGalleryPage({ params }) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const { setLoading } = useLoading();
  
  const [form, setForm] = useState({
    academic_year: "2025-2026",
    event_name: "",
    author: "Admin",
  });

  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [existingImagePath, setExistingImagePath] = useState(null);
  const [customEvent, setCustomEvent] = useState("");

  const academicYears = [];
  const startYear = 2022; 
  for (let i = 0; i < 11; i++) {
    const year = startYear + i;
    academicYears.push(`${year}-${year + 1}`);
  }

  useEffect(() => {
    fetchPhoto();
  }, []);

  const fetchPhoto = async () => {
    try {
      const res = await fetch(`/api/admin/gallery/${resolvedParams.id}`);
      if (res.ok) {
        const data = await res.json();
        const isOther = !EVENT_OPTIONS.includes(data.event_name);
        
        setForm({
          academic_year: data.academic_year || "2025-2026",
          event_name: isOther ? "Other" : data.event_name,
          author: data.author || "Admin",
        });

        if (isOther) setCustomEvent(data.event_name);
        
        setExistingImagePath(data.image_path);
        setPreview(data.image_path);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      Swal.fire("Error", "Failed to load data", "error");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        Swal.fire("File Too Large", "Image size should be less than 5MB", "warning");
        return;
      }
      setNewImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    const finalEventName = form.event_name === "Other" ? customEvent : form.event_name;
    if (!finalEventName) {
      Swal.fire("Missing Fields", "Please provide event name", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", finalEventName);
    fd.append("academic_year", form.academic_year);
    fd.append("event_name", finalEventName);
    fd.append("author", form.author || "Admin");
    fd.append("existing_image", existingImagePath);
    if (newImage) fd.append("image", newImage);

    setLoading(true);
    try {
      const res = await fetch(`/api/admin/gallery/${resolvedParams.id}`, { method: "PUT", body: fd });
      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Updated!", text: "Photo updated successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/gallery/manage");
      } else {
        const err = await res.json();
        setLoading(false);
        Swal.fire("Error", err.error || "Failed to update photo", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-full bg-slate-50 p-3 flex flex-col items-center justify-center overflow-hidden">
      <div className="max-w-4xl w-full space-y-3">
        
        {/* Navigation */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-[#234E70] transition-colors font-black uppercase text-[9px] tracking-widest pl-1"
        >
          <FiArrowLeft size={14} /> Back to Manage
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-[28px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col">
          
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] px-6 py-4 text-white">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md border border-white/10 shadow-lg">
                <FiCamera size={20} />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight uppercase leading-none">Edit Photo</h1>
                <p className="text-white/70 mt-0.5 font-medium text-[10px] tracking-wide">Update photo details</p>
              </div>
            </div>
          </div>

          <div className="p-5 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Image Preview / Upload */}
              <div className="md:col-span-12 lg:col-span-5 flex flex-col space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Preview & Change</label>
                <div 
                   className="aspect-[4/3] rounded-[20px] border-2 border-slate-200 bg-slate-50 overflow-hidden relative group cursor-pointer"
                   onClick={() => document.getElementById('imageInput').click()}
                >
                  <img src={preview} alt="Gallery" className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-center">
                      <FiUploadCloud size={24} className="mb-1" />
                      <p className="text-[9px] font-black uppercase tracking-widest">Replace Photo</p>
                  </div>
                  <input id="imageInput" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </div>
              </div>

              {/* Form Content */}
              <div className="md:col-span-12 lg:col-span-7 flex flex-col space-y-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                       <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]"><FiCalendar className="text-[#0097B2]" /> Year</label>
                       <select
                         value={form.academic_year}
                         onChange={(e) => setForm({ ...form, academic_year: e.target.value })}
                         className="w-full px-3 py-2.5 rounded-lg border-2 border-slate-100 focus:border-[#0097B2]/40 bg-slate-50/50 font-bold text-slate-700 text-xs appearance-none outline-none"
                       >
                         {academicYears.map(year => <option key={year} value={year}>{year}</option>)}
                       </select>
                    </div>
                    <div className="space-y-1.5">
                       <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]"><FiType className="text-[#0097B2]" /> Event Name</label>
                       <select
                         value={form.event_name}
                         onChange={(e) => setForm({ ...form, event_name: e.target.value })}
                         className="w-full px-3 py-2.5 rounded-lg border-2 border-slate-100 focus:border-[#0097B2]/40 bg-slate-50/50 font-bold text-slate-700 text-xs appearance-none outline-none"
                       >
                         {EVENT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                       </select>
                    </div>
                  </div>

                  {form.event_name === "Other" && (
                    <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Custom Event Name</label>
                      <input
                        type="text"
                        value={customEvent}
                        onChange={(e) => setCustomEvent(e.target.value)}
                        placeholder="Enter name..."
                        className="w-full px-3 py-2.5 rounded-lg border-2 border-slate-100 focus:border-[#0097B2]/40 bg-white font-bold text-slate-700 text-xs shadow-inner outline-none"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-4 flex gap-3 mt-auto">
                  <button
                    onClick={() => router.back()}
                    className="px-6 py-2.5 border-2 border-slate-100 text-slate-400 rounded-lg font-black hover:bg-slate-50 transition-all text-[10px] uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 px-6 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-lg font-black shadow-lg shadow-[#0097B2]/10 hover:shadow-[#0097B2]/30 active:scale-[0.98] transition-all text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                  >
                    <FiSave size={14} />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
