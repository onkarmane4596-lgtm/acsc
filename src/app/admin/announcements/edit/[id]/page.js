"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import { 
  FiArrowLeft,
  FiSave,
  FiFileText,
  FiImage,
  FiX,
  FiCalendar,
  FiType,
  FiBell
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

const CATEGORIES = [
  "Academic",
  "General",
  "Exam",
  "Admissions",
  "Scholarship",
  "Result",
  "Important",
  "Placement"
];

export default function EditAnnouncementPage({ params }) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const { setLoading } = useLoading();
  
  const [form, setForm] = useState({
    title: "",
    category: "General",
    author: "Admin",
    notice_date: new Date().toISOString().split("T")[0],
  });

  const [fileType, setFileType] = useState("none");
  const [newImage, setNewImage] = useState(null);
  const [newPdf, setNewPdf] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImagePath, setExistingImagePath] = useState(null);
  const [existingPdfPath, setExistingPdfPath] = useState(null);

  useEffect(() => {
    fetchAnnouncement();
  }, []);

  const fetchAnnouncement = async () => {
    try {
      const res = await fetch(`/api/admin/announcements/${resolvedParams.id}`);
      if (res.ok) {
        const data = await res.json();
        setForm({
          title: data.title || "",
          category: data.category || "General",
          author: data.author || "Admin",
          notice_date: data.notice_date ? data.notice_date.split("T")[0] : new Date().toISOString().split("T")[0],
        });
        
        if (data.image_path) {
          setFileType("image");
          setExistingImagePath(data.image_path);
          setImagePreview(data.image_path);
        } else if (data.pdf_path) {
          setFileType("pdf");
          setExistingPdfPath(data.pdf_path);
        } else {
          setFileType("none");
        }
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      Swal.fire("Error", "Failed to load announcement", "error");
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
      setImagePreview(URL.createObjectURL(file));
      setNewPdf(null);
    }
  };

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        Swal.fire("File Too Large", "PDF size should be less than 10MB", "warning");
        return;
      }
      setNewPdf(file);
      setNewImage(null);
      setImagePreview(null);
    }
  };

  const handleSubmit = async () => {
    if (!form.title || !form.category) {
      Swal.fire("Missing Fields", "Please provide a title and category", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("category", form.category);
    fd.append("author", form.author);
    fd.append("notice_date", form.notice_date);

    if (fileType === "image") {
      if (newImage) {
        fd.append("image", newImage);
        fd.append("existing_pdf", ""); // Clear PDF if new image uploaded
      } else {
        fd.append("existing_image", existingImagePath || "");
        fd.append("existing_pdf", ""); // Ensure PDF is cleared
      }
    } else if (fileType === "pdf") {
      if (newPdf) {
        fd.append("pdf", newPdf);
        fd.append("existing_image", ""); // Clear image if new PDF uploaded
      } else {
        fd.append("existing_pdf", existingPdfPath || "");
        fd.append("existing_image", ""); // Ensure image is cleared
      }
    } else {
      // None selected
      fd.append("existing_image", "");
      fd.append("existing_pdf", "");
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/admin/announcements/${resolvedParams.id}`, {
        method: "PUT",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({
          title: "Updated!",
          text: "Announcement updated successfully",
          icon: "success",
          confirmButtonColor: "#234E70"
        });
        router.push("/admin/announcements/manage");
      } else {
        setLoading(false);
        Swal.fire("Error", "Failed to update announcement", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-full bg-slate-50 p-4 overflow-y-auto admin-scrollbar">
      <div className="max-w-5xl mx-auto space-y-4">
        
        {/* Navigation */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-[#234E70] transition-colors font-black uppercase text-[10px] tracking-widest"
        >
          <FiArrowLeft size={16} /> Back to Manage
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-[32px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-md border border-white/10 shadow-lg">
                <FiBell size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight uppercase leading-none">Edit Announcement</h1>
                <p className="text-white/70 mt-1 font-medium text-xs tracking-wide italic">Update broadcast details</p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Attachments Section */}
              <div className="lg:col-span-1 space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Attachments</h3>
                
                {/* File Type Selection */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer p-3 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-[#0097B2]/40 transition-all">
                    <input
                      type="radio"
                      name="fileType"
                      value="image"
                      checked={fileType === "image"}
                      onChange={(e) => setFileType(e.target.value)}
                      className="w-4 h-4 text-[#0097B2]"
                    />
                    <FiImage className="text-[#0097B2]" size={16} />
                    <span className="text-xs font-bold text-slate-700">Image</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer p-3 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-[#0097B2]/40 transition-all">
                    <input
                      type="radio"
                      name="fileType"
                      value="pdf"
                      checked={fileType === "pdf"}
                      onChange={(e) => setFileType(e.target.value)}
                      className="w-4 h-4 text-[#0097B2]"
                    />
                    <FiFileText className="text-red-500" size={16} />
                    <span className="text-xs font-bold text-slate-700">PDF Document</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer p-3 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-[#0097B2]/40 transition-all">
                    <input
                      type="radio"
                      name="fileType"
                      value="none"
                      checked={fileType === "none"}
                      onChange={(e) => setFileType(e.target.value)}
                      className="w-4 h-4 text-[#0097B2]"
                    />
                    <FiX className="text-slate-400" size={16} />
                    <span className="text-xs font-bold text-slate-700">No Attachment</span>
                  </label>
                </div>

                {/* File Upload/Display */}
                {fileType === "image" && (
                  <div className="space-y-2">
                    {imagePreview && (
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-slate-200">
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full text-xs file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#0097B2] file:text-white hover:file:bg-[#234E70] file:cursor-pointer"
                    />
                    {existingImagePath && !newImage && (
                      <p className="text-[10px] text-slate-500 italic">Current: {existingImagePath.split('/').pop()}</p>
                    )}
                  </div>
                )}

                {fileType === "pdf" && (
                  <div className="space-y-2">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handlePdfChange}
                      className="w-full text-xs file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-red-500 file:text-white hover:file:bg-red-600 file:cursor-pointer"
                    />
                    {newPdf && (
                      <p className="text-[10px] text-slate-700 font-bold">Selected: {newPdf.name}</p>
                    )}
                    {existingPdfPath && !newPdf && (
                      <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                        <p className="text-[10px] text-red-600 font-bold">Current PDF: {existingPdfPath.split('/').pop()}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Basic Information Section */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Basic Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiType className="text-[#0097B2]" /> Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none bg-slate-50/50 font-bold text-slate-700 text-sm appearance-none cursor-pointer"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiCalendar className="text-[#0097B2]" /> Notice Date
                    </label>
                    <input
                      type="date"
                      value={form.notice_date}
                      onChange={(e) => setForm({ ...form, notice_date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none bg-slate-50/50 font-bold text-slate-700 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    <FiType className="text-[#0097B2]" /> Announcement Title
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g., Admission Schedule 2025-26"
                    className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none text-lg font-black text-slate-800 placeholder:font-medium placeholder:text-slate-300"
                  />
                </div>

                {/* Action Buttons */}
                <div className="pt-6 flex gap-3">
                  <button
                    onClick={() => router.back()}
                    className="px-6 py-3 border-2 border-slate-100 text-slate-400 rounded-xl font-black hover:bg-slate-50 transition-all text-[10px] uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transform hover:scale-[1.01] active:scale-[0.99] transition-all text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2"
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
