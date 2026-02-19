"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { 
  FiArrowLeft,
  FiSave,
  FiUploadCloud,
  FiType,
  FiLayers,
  FiCheckCircle,
  FiXCircle
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function EditPopupPage({ params }) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const { setLoading } = useLoading();
  
  const [title, setTitle] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [existingImagePath, setExistingImagePath] = useState(null);

  useEffect(() => {
    fetchPopup();
  }, []);

  const fetchPopup = async () => {
    try {
      const res = await fetch(`/api/admin/popups/${resolvedParams.id}`);
      if (res.ok) {
        const data = await res.json();
        setTitle(data.title || "");
        setIsActive(data.is_active === 1 || data.is_active === true);
        setExistingImagePath(data.image_path);
        setPreview(data.image_path);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      Swal.fire("Error", "Failed to load popup data", "error");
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
    if (!title) {
      Swal.fire("Missing Fields", "Please provide a title", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", title);
    fd.append("is_active", isActive ? "true" : "false");
    fd.append("existing_image", existingImagePath);
    if (newImage) fd.append("image", newImage);

    setLoading(true);
    try {
      const res = await fetch(`/api/admin/popups/${resolvedParams.id}`, {
        method: "PUT",
        body: fd,
      });

      const contentType = res.headers.get("content-type");
      if (res.ok) {
        setLoading(false);
        Swal.fire({
          title: "Updated!",
          text: "Popup banner updated successfully",
          icon: "success",
          confirmButtonColor: "#234E70"
        });
        router.push("/admin/popups/manage");
      } else {
        setLoading(false);
        if (contentType && contentType.includes("application/json")) {
          const err = await res.json();
          Swal.fire("Error", err.error || err.details || "Failed to update popup", "error");
        } else {
          const text = await res.text();
          console.error("Non-JSON Error Response:", text);
          Swal.fire("Server Error", "Invalid server response. Check terminal logs.", "error");
        }
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
      console.error("PUT Fetch Error:", error);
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
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md border border-white/10 shadow-lg">
                <FiLayers size={20} />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight uppercase leading-none">Edit Popup Banner</h1>
                <p className="text-white/70 mt-0.5 font-medium text-[10px] tracking-wide">Update promotional settings</p>
              </div>
            </div>
          </div>

          <div className="p-5 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Media selection */}
              <div className="md:col-span-12 lg:col-span-5 flex flex-col space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Banner Image</label>
                <div 
                   className="aspect-square rounded-[20px] border-2 border-slate-200 bg-slate-50 overflow-hidden relative group cursor-pointer"
                   onClick={() => document.getElementById('imageInput').click()}
                >
                  <img src={preview} alt="Popup" className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-center">
                      <FiUploadCloud size={24} className="mb-1" />
                      <p className="text-[9px] font-black uppercase tracking-widest">Replace Image</p>
                  </div>
                  <input id="imageInput" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </div>
              </div>

              {/* Form Content */}
              <div className="md:col-span-12 lg:col-span-7 flex flex-col space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]"><FiType className="text-[#0097B2]" /> Banner Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 bg-slate-50/30 font-black text-slate-800 text-sm outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Status Control</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsActive(true)}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border-2
                          ${isActive 
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200 shadow-sm" 
                            : "bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100"}`}
                      >
                        <FiCheckCircle size={14} />
                        Active
                      </button>
                      <button
                        onClick={() => setIsActive(false)}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border-2
                          ${!isActive 
                            ? "bg-rose-50 text-rose-600 border-rose-200 shadow-sm" 
                            : "bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100"}`}
                      >
                        <FiXCircle size={14} />
                        Inactive
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3 mt-auto">
                  <button
                    onClick={() => router.back()}
                    className="px-6 py-3 border-2 border-slate-100 text-slate-400 rounded-lg font-black hover:bg-slate-50 transition-all text-[10px] uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-lg font-black shadow-lg shadow-[#0097B2]/10 hover:shadow-[#0097B2]/30 active:scale-[0.98] transition-all text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                  >
                    <FiSave size={14} />
                    Update Settings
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
