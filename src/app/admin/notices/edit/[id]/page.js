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
  FiCalendar
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function EditNoticePage({ params }) {
  const router = useRouter();
  // Unwrap params using React.use() if it's a promise, or use it directly if not.
  // In Next.js 15, params is a promise.
  const resolvedParams = React.use(params);
  const { setLoading } = useLoading();
  const [formData, setFormData] = useState({
    title: "",
    category: "General",
    author: "Admin",
    notice_date: new Date().toISOString().split("T")[0],
    image: null,
    pdf: null,
    existingImage: null,
    existingPdf: null
  });
  const [fileType, setFileType] = useState("none"); // "image", "pdf", "none"

  useEffect(() => {
    if (resolvedParams?.id) {
        fetchNotice(resolvedParams.id);
    }
  }, [resolvedParams]);

  const fetchNotice = async (id) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/notices/${id}`);
      if (res.ok) {
        const data = await res.json();
        setFormData({
            title: data.title,
            category: data.category,
            author: data.author || "Admin",
            notice_date: data.notice_date ? new Date(data.notice_date).toISOString().split("T")[0] : "",
            image: null,
            pdf: null,
            existingImage: data.image_path,
            existingPdf: data.pdf_path
        });
        if (data.image_path) setFileType("image");
        else if (data.pdf_path) setFileType("pdf");
        else setFileType("none");
      } else {
        Swal.fire("Error", "Failed to load notice", "error");
        router.push("/admin/notices/manage");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Connection error", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (type === "image") {
        if (file.size > 5 * 1024 * 1024) {
          Swal.fire("Error", "Image size should be less than 5MB", "error");
          return;
        }
        setFormData({ ...formData, image: file, pdf: null });
      } else {
        if (file.type !== "application/pdf") {
            Swal.fire("Error", "Please upload a valid PDF file", "error");
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
          Swal.fire("Error", "PDF size should be less than 10MB", "error");
          return;
        }
        setFormData({ ...formData, pdf: file, image: null });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("author", formData.author);
    data.append("notice_date", formData.notice_date);
    
    if (fileType === "image") {
        if (formData.image) data.append("image", formData.image);
        // If switching from PDF to Image, request removal of PDF
        if (formData.existingPdf) data.append("removePdf", "true");
        // If user removed existing image but didn't upload new one? 
        // Logic: if fileType is image, we either have existingImage or new image.
        // If neither, handle as "none".
    } else if (fileType === "pdf") {
        if (formData.pdf) data.append("pdf", formData.pdf);
        if (formData.existingImage) data.append("removeImage", "true");
    } else {
        // None
        if (formData.existingImage) data.append("removeImage", "true");
        if (formData.existingPdf) data.append("removePdf", "true");
    }

    try {
      const res = await fetch(`/api/admin/notices/${resolvedParams.id}`, {
        method: "PUT",
        body: data,
      });

      if (res.ok) {
        Swal.fire({
            title: "Success!",
            text: "Notice updated successfully",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            router.push("/admin/notices/manage");
        });
      } else {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update notice");
      }
    } catch (error) {
      console.error("Update Error:", error);
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/admin/notices/manage"
              className="p-2 bg-white text-slate-400 rounded-xl shadow-sm border border-slate-100 hover:text-[#234E70] hover:border-[#234E70] transition-all"
            >
              <FiArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Edit Notice</h1>
              <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Update notice details and attachments</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-[24px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Basic Info Section */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Basic Information</h2>
                    
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Notice Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({...formData, title: e.target.value})}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0097B2] font-bold text-slate-700 transition-all placeholder:text-slate-300 text-sm"
                                placeholder="Enter notice title"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Category</label>
                                <div className="relative">
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0097B2] font-bold text-slate-700 appearance-none cursor-pointer text-sm"
                                    >
                                        <option value="General">General</option>
                                        <option value="Academic">Academic</option>
                                        <option value="Sports">Sports</option>
                                        <option value="Scholarship">Scholarship</option>
                                        <option value="Cultural">Cultural</option>
                                        <option value="Fees">Fees</option>
                                        <option value="Workshop">Workshop</option>
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                 <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Notice Date</label>
                                 <div className="relative">
                                    <input 
                                        type="date"
                                        value={formData.notice_date}
                                        onChange={(e) => setFormData({...formData, notice_date: e.target.value})}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0097B2] font-bold text-slate-700 text-sm"
                                    />
                                    <FiCalendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                 </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Attachments Section */}
                <div className="space-y-4">
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Attachments</h2>
                    
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                         <div className="flex flex-col gap-2">
                            <label className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all border text-xs font-bold ${fileType === 'image' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100'}`}>
                                <input 
                                    type="radio" 
                                    name="fileType" 
                                    checked={fileType === 'image'} 
                                    onChange={() => setFileType('image')}
                                    className="hidden"
                                />
                                <FiImage size={14} /> Image
                            </label>
                            <label className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all border text-xs font-bold ${fileType === 'pdf' ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100'}`}>
                                <input 
                                    type="radio" 
                                    name="fileType" 
                                    checked={fileType === 'pdf'} 
                                    onChange={() => setFileType('pdf')}
                                    className="hidden"
                                />
                                <FiFileText size={14} /> PDF Document
                            </label>
                             <label className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all border text-xs font-bold ${fileType === 'none' ? 'bg-slate-200 border-slate-300 text-slate-600' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100'}`}>
                                <input 
                                    type="radio" 
                                    name="fileType" 
                                    checked={fileType === 'none'} 
                                    onChange={() => setFileType('none')}
                                    className="hidden"
                                />
                                <FiX size={14} /> No Attachment
                            </label>
                         </div>

                         {fileType === 'image' && (
                             <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
                                 <input
                                     type="file"
                                     accept="image/*"
                                     onChange={(e) => handleFileChange(e, 'image')}
                                     className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-semibold file:bg-[#234E70] file:text-white hover:file:bg-[#0097B2] cursor-pointer"
                                 />
                                 {formData.existingImage && !formData.image && (
                                     <div className="mt-1 text-[10px] text-green-600 flex items-center gap-1 font-bold">
                                         <span>Current:</span> 
                                         <a href={formData.existingImage} target="_blank" className="underline truncate max-w-[150px] block">{formData.existingImage.split('/').pop()}</a>
                                     </div>
                                 )}
                             </div>
                         )}

                         {fileType === 'pdf' && (
                             <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
                                 <input
                                     type="file"
                                     accept="application/pdf"
                                     onChange={(e) => handleFileChange(e, 'pdf')}
                                     className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-semibold file:bg-[#234E70] file:text-white hover:file:bg-[#0097B2] cursor-pointer"
                                 />
                                 {formData.existingPdf && !formData.pdf && (
                                     <div className="mt-1 text-[10px] text-green-600 flex items-center gap-1 font-bold p-1 bg-green-50 rounded">
                                         <span>Current:</span> 
                                         <a href={formData.existingPdf} target="_blank" className="underline truncate max-w-[150px] block">{formData.existingPdf.split('/').pop()}</a>
                                     </div>
                                 )}
                             </div>
                         )}
                    </div>
                </div>

            </div>
            
            {/* Actions */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <Link
                    href="/admin/notices/manage"
                    className="px-6 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-slate-200 transition-all text-xs uppercase tracking-wider"
                >
                    Cancel
                </Link>
                <button
                    type="submit"
                    className="px-8 py-2.5 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-blue-200 transition-all hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-95 text-xs uppercase tracking-widest flex items-center gap-2"
                >
                    <FiSave size={16} />
                    Save Changes
                </button>
            </div>
        </form>
      </div>
    </div>
  );
}
