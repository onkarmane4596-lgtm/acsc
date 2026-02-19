"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import {
    UserPlus,
    UploadCloud,
    FileText,
    X,
    Check,
    Loader2,
    User,
    GraduationCap,
    Briefcase,
    ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AddFacultyPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        designation: "",
        education: "",
    });
    const [photo, setPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhoto(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleResumeChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setResume(file);
        }
    };

    const removePhoto = () => {
        if (photoPreview) {
            URL.revokeObjectURL(photoPreview);
        }
        setPhoto(null);
        setPhotoPreview(null);
    };

    const removeResume = () => {
        setResume(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const deptData = localStorage.getItem("department");
        if (!deptData) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please login first",
                border: "none",
                background: "#1e293b",
                color: "#fff",
                confirmButtonColor: "#3b82f6",
            });
            router.push("/department/login");
            return;
        }

        const department = JSON.parse(deptData);
        const dept_id = department.dept_id;

        if (!photo) {
            Swal.fire({
                icon: "warning",
                title: "Photo Missing",
                text: "Please upload a faculty photo",
                background: "#1e293b",
                color: "#fff",
                confirmButtonColor: "#3b82f6",
            });
            return;
        }

        if (!resume) {
            Swal.fire({
                icon: "warning",
                title: "Resume Missing",
                text: "Please upload a professional resume",
                background: "#1e293b",
                color: "#fff",
                confirmButtonColor: "#3b82f6",
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("dept_id", dept_id);
            formData.append("name", form.name);
            formData.append("designation", form.designation);
            formData.append("education", form.education);
            formData.append("photo", photo);
            formData.append("resume", resume);

            const res = await fetch("/api/department/faculty/add", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || result.details || "Failed to add faculty member");
            }

            await Swal.fire({
                icon: "success",
                title: "Successfully Added",
                text: `${form.name} has been added to the faculty list.`,
                background: "#1e293b",
                color: "#fff",
                confirmButtonColor: "#3b82f6",
                confirmButtonText: "Perfect",
            });

            setForm({
                name: "",
                designation: "",
                education: "",
            });
            removePhoto();
            removeResume();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Process Failed",
                text: error.message || "Failed to save data. Please try again.",
                background: "#1e293b",
                color: "#fff",
                confirmButtonColor: "#ef4444",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-4 md:p-8 selection:bg-blue-500/30">
            {/* Background Orbs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-5%] left-[-5%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-indigo-600/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Back Button */}
                <Link
                    href="/department/dashboard"
                    className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-blue-400 transition-all mb-8 group"
                >
                    <div className="bg-white/5 p-2 rounded-lg group-hover:bg-blue-500/10 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    <span>Back to Dashboard</span>
                </Link>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-4 mb-3">
                            <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-600/20">
                                <UserPlus className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-3xl font-black tracking-tight">Add Faculty</h1>
                        </div>
                        <p className="text-white/40 max-w-md">
                            Onboard new faculty members with their professional credentials and documentation.
                        </p>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl">
                    <form onSubmit={handleSubmit} className="divide-y divide-white/5">
                        {/* Photo Section */}
                        <div className="p-8 md:p-10">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="relative group">
                                    <div className="w-40 h-40 rounded-[2.5rem] bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden transition-all group-hover:border-blue-500/50">
                                        {photoPreview ? (
                                            <>
                                                <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={removePhoto}
                                                    className="absolute inset-0 bg-red-600/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                                                >
                                                    <X className="w-8 h-8 text-white" />
                                                </button>
                                            </>
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 text-white/20 group-hover:text-blue-400/50 transition-colors">
                                                <User className="w-12 h-12" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">No Image</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg border-4 border-[#0f172a]">
                                        <Check className="w-5 h-5 text-white" />
                                    </div>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-lg font-bold mb-2">Faculty Portrait</h3>
                                    <p className="text-sm text-white/40 mb-6">Upload a professional high-resolution photo for the public portal.</p>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handlePhotoChange}
                                        className="hidden"
                                        id="photo-upload"
                                    />
                                    <label
                                        htmlFor="photo-upload"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-white/90 text-[#0f172a] rounded-xl cursor-pointer font-bold text-sm transition-all active:scale-95 shadow-xl"
                                    >
                                        <UploadCloud className="w-4 h-4" />
                                        Upload Photo
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="p-8 md:p-10 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/20 group-focus-within:text-blue-400">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Enter full name"
                                            className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Designation</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/20 group-focus-within:text-blue-400">
                                            <Briefcase className="w-5 h-5" />
                                        </div>
                                        <input
                                            type="text"
                                            name="designation"
                                            value={form.designation}
                                            onChange={handleChange}
                                            placeholder="e.g. Associate Professor"
                                            className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Education Qualifications</label>
                                <div className="relative group">
                                    <div className="absolute top-4 left-4 pointer-events-none text-white/20 group-focus-within:text-blue-400">
                                        <GraduationCap className="w-5 h-5" />
                                    </div>
                                    <textarea
                                        name="education"
                                        value={form.education}
                                        onChange={handleChange}
                                        placeholder="e.g. Ph.D. in Computer Science"
                                        rows={3}
                                        className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all resize-none"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Resume Section */}
                        <div className="p-8 md:p-10">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Document Storage</label>
                                <div className={`relative rounded-3xl border-2 border-dashed transition-all p-10 text-center ${resume ? 'border-green-500/30 bg-green-500/5' : 'border-white/10 hover:border-blue-500/30 hover:bg-white/5'}`}>
                                    {resume ? (
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20">
                                                <FileText className="w-8 h-8 text-white" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-lg">{resume.name}</p>
                                                <p className="text-white/40 text-xs">{(resume.size / 1024).toFixed(2)} KB • Document Verified</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={removeResume}
                                                className="mt-2 text-red-400 text-xs font-bold hover:text-red-300 transition-colors uppercase tracking-widest"
                                            >
                                                Remove Document
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-4">
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                onChange={handleResumeChange}
                                                className="hidden"
                                                id="resume-upload"
                                            />
                                            <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center gap-4">
                                                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-blue-500/10">
                                                    <UploadCloud className="w-8 h-8 text-white/20" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-blue-400">Upload Professional Resume</p>
                                                    <p className="text-white/20 text-xs mt-1">Accepts PDF, DOCX up to 5MB</p>
                                                </div>
                                            </label>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-lg shadow-2xl shadow-blue-600/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 overflow-hidden group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                {loading ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                        <span>PROCESSING DATA...</span>
                                    </>
                                ) : (
                                    <>
                                        <Check className="w-6 h-6" />
                                        <span>CONFIRM & ADD MEMBER</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                <p className="text-center mt-8 text-white/10 text-[10px] font-bold uppercase tracking-[0.2em]">
                    Departmental Human Resources Management System
                </p>
            </div>
        </div>
    );
}

