"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiCheck, FiX, FiArrowLeft, FiUser, FiMessageSquare, FiSave } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EditTestimonialPage({ params }) {
    const router = useRouter();
    const { id } = use(params);
    
    const [formData, setFormData] = useState({
        name: "",
        designation: "",
        message: "",
    });
    const [existingImage, setExistingImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchRecord();
    }, [id]);

    const fetchRecord = async () => {
        try {
            const res = await fetch(`/api/admin/testimonials/${id}`);
            const result = await res.json();
            if (result.success) {
                setFormData({
                    name: result.data.name,
                    designation: result.data.designation,
                    message: result.data.message,
                });
                setExistingImage(result.data.image_url);
            } else {
                Swal.fire("Error", "Testimonial not found", "error");
                router.push("/admin/testimonials/manage");
            }
        } catch (error) {
            console.error("Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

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
        setSaving(true);

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("designation", formData.designation);
            data.append("message", formData.message);
            if (selectedImage) {
                data.append("image", selectedImage);
            }

            const res = await fetch(`/api/admin/testimonials/${id}`, {
                method: "POST", // Using POST for multipart update
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to update testimonial");
            }

            await Swal.fire({
                icon: "success",
                title: "Updated",
                text: "Testimonial updated successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/testimonials/manage");

        } catch (error) {
            console.error("Update Error:", error);
            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text: error.message || "Something went wrong.",
                confirmButtonColor: "#234E70",
            });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="h-[calc(100vh-140px)] flex items-center justify-center bg-[#F8FAFC]">
            <div className="w-8 h-8 border-3 border-[#0097B2] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="h-[calc(100vh-140px)] bg-[#F8FAFC] flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <Link
                            href="/admin/testimonials/manage"
                            className="flex items-center text-[10px] font-bold text-gray-400 hover:text-[#234E70] transition-colors mb-0.5 uppercase tracking-tighter"
                        >
                            <FiArrowLeft className="mr-1" /> Back to Manage
                        </Link>
                        <h1 className="text-xl font-black text-[#234E70] flex items-center gap-2 leading-none">
                            <FiMessageSquare className="text-[#0097B2]" />
                            Edit Testimonial
                        </h1>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                            Modify feedback details
                        </p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[1.25rem] shadow-xl shadow-[#234E70]/5 p-5 border border-gray-50">
                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {/* Name */}
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 tracking-widest uppercase mb-1">
                                    Full Name *
                                </label>
                                <div className="relative group">
                                    <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0097B2] transition-colors text-xs" />
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] outline-none transition-all font-semibold text-xs text-[#234E70]"
                                    />
                                </div>
                            </div>

                            {/* Designation */}
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 tracking-widest uppercase mb-1">
                                    Designation / Role *
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] outline-none transition-all font-semibold text-xs text-[#234E70]"
                                />
                            </div>

                            {/* Message */}
                            <div className="md:col-span-2">
                                <label className="block text-[9px] font-black text-gray-400 tracking-widest uppercase mb-1">
                                    Testimonial Message *
                                </label>
                                <textarea
                                    required
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] outline-none transition-all font-semibold text-xs text-[#234E70] resize-none"
                                />
                            </div>
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-[9px] font-black text-gray-400 tracking-widest uppercase mb-1">
                                Person Image
                            </label>
                            <div className={`
                                relative border-2 border-dashed rounded-xl p-4 text-center transition-all
                                ${selectedImage
                                    ? "border-[#0097B2] bg-cyan-50/20"
                                    : "border-gray-100 bg-gray-50/30 hover:border-[#0097B2]/20 hover:bg-gray-50"}
                            `}>
                                <input
                                    id="image-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />

                                {selectedImage ? (
                                    <div className="flex items-center justify-center gap-3 animate-fade-in">
                                        <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-[#0097B2] shadow-sm shrink-0">
                                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="text-left flex-1 truncate">
                                            <p className="text-xs font-bold text-[#234E70] truncate leading-tight">
                                                {selectedImage.name}
                                            </p>
                                            <p className="text-[8px] text-[#0097B2] font-black uppercase tracking-widest">
                                                New image selected
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setSelectedImage(null);
                                                setPreviewUrl(null);
                                                document.getElementById("image-upload").value = "";
                                            }}
                                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-md transition-colors"
                                        >
                                            <FiX size={14} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-4 py-1">
                                        {existingImage ? (
                                            <>
                                                <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-100 shadow-sm shrink-0">
                                                    <img src={existingImage} alt="Current" className="w-full h-full object-cover" />
                                                </div>
                                                <div className="text-left">
                                                    <p className="text-[11px] font-bold text-[#234E70] leading-none mb-1">Existing Image Active</p>
                                                    <p className="text-[8px] text-[#0097B2] font-black uppercase tracking-widest">Click to replace</p>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <FiUpload size={18} className="text-[#0097B2] opacity-50" />
                                                <div className="text-left">
                                                    <p className="text-[11px] font-bold text-gray-500">Drop image here or <span className="text-[#0097B2]">browse</span></p>
                                                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-tighter">Square recommended</p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-1">
                            <button
                                type="submit"
                                disabled={saving}
                                className={`
                                    w-full py-3 rounded-lg text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg transition-all
                                    ${saving
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:scale-[1.01] active:scale-[0.99] hover:shadow-cyan-500/10"}
                                `}
                            >
                                {saving ? (
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Saving...
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2">
                                        <FiSave /> Save Changes
                                    </div>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
