"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiCheck, FiX, FiArrowLeft, FiFileText, FiCalendar, FiBriefcase, FiClock, FiType, FiInfo } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoading } from "@/context/LoadingContext";

export default function AddTenderPage() {
    const router = useRouter();
    const { setLoading } = useLoading();
    
    const [formData, setFormData] = useState({
        name: "",
        year: "",
        start_date: "",
        end_date: "",
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [years, setYears] = useState([]);

    useEffect(() => {
        const currentYear = new Date().getFullYear();
        const tempYears = [];
        for (let i = currentYear - 3; i <= currentYear + 7; i++) {
            tempYears.push(`${i}-${i + 1}`);
        }
        setYears(tempYears);
        setFormData(prev => ({ ...prev, year: `${currentYear}-${currentYear + 1}` }));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                Swal.fire({
                    icon: "error",
                    title: "Invalid File Type",
                    text: "Please upload only PDF documents.",
                    confirmButtonColor: "#234E70",
                });
                return;
            }
            setSelectedFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            Swal.fire({ icon: "warning", title: "File Required", text: "Please select a PDF document.", confirmButtonColor: "#234E70" });
            return;
        }

        setLoading(true);
        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("year", formData.year);
            data.append("start_date", formData.start_date);
            data.append("end_date", formData.end_date);
            data.append("pdf", selectedFile);
            data.append("author", "Admin");

            const res = await fetch("/api/admin/tenders", { method: "POST", body: data });
            const result = await res.json();

            if (!res.ok) throw new Error(result.error || "Failed to add tender");

            setLoading(false);
            await Swal.fire({ icon: "success", title: "Published", text: "Tender notice has been published!", confirmButtonColor: "#234E70" });
            router.push("/admin/tenders/manage");
        } catch (error) {
            setLoading(false);
            Swal.fire({ icon: "error", title: "Failed", text: error.message, confirmButtonColor: "#234E70" });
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
                                <FiBriefcase size={20} />
                            </div>
                            <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add New Tender</h1>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Official Procurement Portal</p>
                    </div>
                    <Link href="/admin/tenders/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                        <FiArrowLeft /> Back to List
                    </Link>
                </div>

                {/* Main Content Card */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Left Panel: File Dropzone (40%) */}
                    <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                        <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                            <FiInfo size={10} className="text-[#0097B2]" />
                            <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Document Required</span>
                        </div>

                        <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Tender PDF Upload</label>
                        
                        <div 
                            className={`
                                relative flex-1 max-h-[300px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                                ${selectedFile ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                            `}
                            onClick={() => document.getElementById('pdf-upload').click()}
                        >
                            <input id="pdf-upload" type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
                            
                            {selectedFile ? (
                                <div className="text-center p-6 animate-in zoom-in duration-300">
                                    <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
                                        <FiCheck size={36} />
                                    </div>
                                    <p className="text-xs font-black text-[#234E70] line-clamp-2 px-4 mb-2">{selectedFile.name}</p>
                                    <div className="inline-flex py-1 px-3 bg-slate-100 rounded-full text-[9px] font-black text-slate-500 uppercase">
                                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB PDF
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-6 space-y-4">
                                    <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                        <FiUpload size={32} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-slate-700">Drop PDF Here</p>
                                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">Maximum file size: 50MB</p>
                                    </div>
                                    <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse Files</button>
                                </div>
                            )}

                            {selectedFile && (
                                <button 
                                    onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                                    className="absolute bottom-4 p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors shadow-lg"
                                >
                                    <FiX size={14} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Form Fields (60%) */}
                    <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-6">
                        {/* Title Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiType className="text-[#0097B2]" /> Tender Notice Title
                            </label>
                            <input
                                required
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Infrastructure Maintenance Tender 2026-27"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>

                        {/* Grid Fields */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiCalendar className="text-[#0097B2]" /> Academic Year
                                </label>
                                <select
                                    required
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                                >
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 text-emerald-500">
                                    <FiClock /> Start Date
                                </label>
                                <input
                                    required
                                    type="date"
                                    name="start_date"
                                    value={formData.start_date}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-emerald-200 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        {/* End Date Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 text-rose-500">
                                <FiClock /> Submission Deadline (Expiry Date)
                            </label>
                            <input
                                required
                                type="date"
                                name="end_date"
                                value={formData.end_date}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-rose-200 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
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
                                className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                            >
                                <FiUpload size={18} /> Publish Official Notice
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
