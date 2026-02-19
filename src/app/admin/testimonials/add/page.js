"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiCheck, FiX, FiArrowLeft, FiUser, FiMessageSquare, FiBriefcase, FiType, FiInfo } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AddTestimonialPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        designation: "",
        message: "",
    });
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith("image/")) {
                Swal.fire({
                    icon: "error",
                    title: "Invalid File Type",
                    text: "Please upload only image files.",
                    confirmButtonColor: "#234E70",
                });
                return;
            }
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("designation", formData.designation);
            data.append("message", formData.message);
            if (selectedImage) {
                data.append("image", selectedImage);
            }

            const res = await fetch("/api/admin/testimonials", {
                method: "POST",
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to add testimonial");
            }

            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "Testimonial added successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/testimonials/manage");

        } catch (error) {
            console.error("Add Error:", error);
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: error.message || "Something went wrong.",
                confirmButtonColor: "#234E70",
            });
        } finally {
            setUploading(false);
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
                                <FiMessageSquare size={20} />
                            </div>
                            <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add Testimonial</h1>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Showcase Success Stories</p>
                    </div>
                    <Link href="/admin/testimonials/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                        <FiArrowLeft /> Back to List
                    </Link>
                </div>

                {/* Main Content Card */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Left Panel: Person Image (40%) */}
                    <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                        <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                            <FiInfo size={10} className="text-[#0097B2]" />
                            <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Square Recommended</span>
                        </div>

                        <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Profile Image (Optional)</label>
                        
                        <div 
                            className={`
                                relative flex-1 max-h-[300px] aspect-square mx-auto border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                                ${selectedImage ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                            `}
                            onClick={() => document.getElementById('image-upload').click()}
                        >
                            <input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                            
                            {selectedImage ? (
                                <div className="w-full h-full p-2 animate-in zoom-in duration-300">
                                    <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-lg">
                                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                            <p className="text-white text-[10px] font-black uppercase tracking-widest">Change Photo</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-6 space-y-4">
                                    <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                        <FiUpload size={32} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-slate-700">Drop Image Here</p>
                                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">JPG, PNG or WEBP</p>
                                    </div>
                                    <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse Files</button>
                                </div>
                            )}

                            {selectedImage && (
                                <button 
                                    onClick={(e) => { e.stopPropagation(); setSelectedImage(null); setPreviewUrl(null); }}
                                    className="absolute bottom-6 right-6 p-2.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors shadow-lg z-10"
                                >
                                    <FiX size={16} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Form Fields (60%) */}
                    <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-5">
                        <div className="grid grid-cols-2 gap-5 text-nowrap">
                            {/* Name Field */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiUser className="text-[#0097B2]" /> Full Name *
                                </label>
                                <input
                                    required
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. John Doe"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>

                            {/* Designation Field */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiBriefcase className="text-[#0097B2]" /> Designation *
                                </label>
                                <input
                                    required
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    placeholder="e.g. Alumnus 2022"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Testimonial Message */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiType className="text-[#0097B2]" /> Testimonial Content *
                            </label>
                            <textarea
                                required
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Share your experience with the institution..."
                                className="w-full h-32 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm resize-none"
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
                                onClick={handleSubmit}
                                disabled={uploading}
                                className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {uploading ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        <FiCheck size={18} /> Add Success Story
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
