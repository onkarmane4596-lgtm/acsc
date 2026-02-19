"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { 
  FiUploadCloud, FiCheck, FiX, FiArrowLeft, FiFileText, 
  FiLayers, FiActivity, FiTag, FiType, FiCalendar, 
  FiChevronRight, FiDatabase, FiPlus
} from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoading } from "@/context/LoadingContext";

export default function AdminAddAqarSupportingDocPage() {
    const router = useRouter();
    const { setLoading } = useLoading();
    const [formData, setFormData] = useState({
        year: "",
        criterion_title: "",
        criteria_subpoint: "",
        metric_no: "",
        metric_description: "",
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [years, setYears] = useState([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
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
                    title: "Invalid File",
                    text: "Only PDF documents are allowed.",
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
            Swal.fire({ icon: "warning", title: "Missing File", text: "PDF evidence is required.", confirmButtonColor: "#234E70" });
            return;
        }

        setLoading(true);
        try {
            const data = new FormData();
            data.append("pdf", selectedFile);
            data.append("year", formData.year);
            data.append("criterion_title", formData.criterion_title);
            data.append("criteria_subpoint", formData.criteria_subpoint);
            data.append("metric_no", formData.metric_no);
            data.append("metric_description", formData.metric_description);

            const res = await fetch("/api/admin/aqar-supporting-docs", { method: "POST", body: data });
            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            setLoading(false);
            await Swal.fire({ icon: "success", title: "Success", text: "Document archived successfully.", timer: 1500, showConfirmButton: false });
            router.push("/admin/aqar-supporting-docs/manage");
        } catch (error) {
            setLoading(false);
            Swal.fire("Error", error.message || "Failed to save record.", "error");
        }
    };

    if (!mounted) return null;

    return (
        <div className="h-[calc(100vh-80px)] bg-[#F8FAFC] p-4 lg:p-6 flex flex-col items-center justify-center overflow-hidden">
            
            <div className="max-w-5xl w-full flex flex-col h-full max-h-[600px] gap-4">
                
                {/* Compact Header */}
                <div className="flex items-center justify-between px-2 shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#234E70] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-900/10">
                            <FiPlus size={20} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase leading-none">New AQAR Doc</h1>
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Institutional Compliance Registry</p>
                        </div>
                    </div>
                    <Link href="/admin/aqar-supporting-docs/manage" className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 text-slate-400 hover:text-[#234E70] rounded-lg text-[9px] font-black uppercase tracking-widest transition-all">
                        <FiArrowLeft /> Back to Registry
                    </Link>
                </div>

                {/* Main Content Area - constrained to single screen */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-50 overflow-hidden flex flex-col lg:flex-row">
                    
                    {/* Left: Compact Dropzone (35%) */}
                    <div className="lg:w-[35%] bg-slate-50/50 border-r border-slate-100 p-6 flex flex-col">
                        <div className="mb-4">
                            <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">00_Evidence_Asset</h3>
                        </div>

                        <div 
                            className={`flex-1 border-2 border-dashed rounded-[1.5rem] flex flex-col items-center justify-center transition-all cursor-pointer group relative overflow-hidden
                                ${selectedFile ? "border-emerald-400 bg-emerald-50/20" : "border-slate-200 bg-white hover:border-blue-400"}
                            `}
                            onClick={() => document.getElementById('file-upload').click()}
                        >
                            <input id="file-upload" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                            
                            {selectedFile ? (
                                <div className="text-center p-4">
                                    <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                                        <FiCheck size={28} />
                                    </div>
                                    <p className="text-[10px] font-black text-slate-700 line-clamp-1 px-4">{selectedFile.name}</p>
                                    <span className="text-[8px] font-bold text-emerald-600 uppercase mt-1 block tracking-tighter">Payload_Ready</span>
                                </div>
                            ) : (
                                <div className="text-center p-4 space-y-3">
                                    <div className="w-14 h-14 bg-white text-slate-300 rounded-2xl flex items-center justify-center mx-auto border border-slate-100 group-hover:text-blue-500 transition-colors">
                                        <FiUploadCloud size={28} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-black text-slate-700 uppercase tracking-tight">Select PDF</p>
                                        <p className="text-[8px] text-slate-300 font-bold uppercase tracking-widest mt-0.5">Max Archive: 10MB</p>
                                    </div>
                                </div>
                            )}

                            {selectedFile && (
                                <button 
                                    onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                                    className="absolute top-3 right-3 p-1.5 bg-white text-rose-500 rounded-lg shadow-sm border border-slate-100 hover:bg-rose-500 hover:text-white transition-all"
                                >
                                    <FiX size={12} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Right: Optimized Form (65%) */}
                    <div className="lg:w-[65%] p-8 flex flex-col justify-center gap-5">
                        <div className="space-y-4 max-w-lg mx-auto w-full">
                            
                            {/* Academic Year */}
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                   <FiCalendar className="text-blue-500" /> 001 Academic Session
                                </label>
                                <div className="relative">
                                    <select
                                        name="year"
                                        value={formData.year}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 py-2.5 outline-none transition-all font-bold text-slate-700 text-xs appearance-none cursor-pointer"
                                    >
                                        {years.map(y => <option key={y} value={y}>{y}</option>)}
                                    </select>
                                    <FiChevronRight size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 rotate-90 pointer-events-none" />
                                </div>
                            </div>

                            {/* Criterion Selection */}
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                   <FiLayers className="text-blue-500" /> 002 Criterion
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="criterion_title"
                                    value={formData.criterion_title}
                                    onChange={handleChange}
                                    placeholder="Criterion : 1.0 Name..."
                                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 py-2.5 outline-none transition-all font-bold text-slate-700 text-xs shadow-inner"
                                />
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                 <div className="space-y-1.5">
                                  <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                     <FiActivity className="text-blue-500" /> 003 Subpoint
                                  </label>
                                  <input
                                      required
                                      name="criteria_subpoint"
                                      value={formData.criteria_subpoint}
                                      onChange={handleChange}
                                      placeholder="e.g. Curricular Planning"
                                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 py-2.5 outline-none transition-all font-bold text-slate-700 text-xs shadow-inner"
                                  />
                              </div>
                              <div className="space-y-1.5">
                                  <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                     <FiTag className="text-blue-500" /> 004 Metric ID
                                  </label>
                                  <input
                                      required
                                      name="metric_no"
                                      value={formData.metric_no}
                                      onChange={handleChange}
                                      placeholder="e.g. 1.1.2"
                                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 py-2.5 outline-none transition-all font-bold text-slate-700 text-xs shadow-inner"
                                  />
                              </div>

                             
                            </div>

                            {/* Evidence Summary */}
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                   <FiType className="text-blue-500" /> 005 Matric Description
                                </label>
                                <input
                                    required
                                    name="metric_description"
                                    value={formData.metric_description}
                                    onChange={handleChange}
                                    placeholder="Brief summary of the artifact..."
                                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 py-2.5 outline-none transition-all font-bold text-slate-700 text-xs shadow-inner"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 flex gap-3 pb-2">
                                <button
                                    onClick={() => router.back()}
                                    type="button"
                                    className="px-6 py-3 bg-slate-50 text-slate-400 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-slate-100 transition-all active:scale-95"
                                >
                                    Discard
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    className="flex-1 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    Commit Record <FiChevronRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
            
            <style jsx global>{`
                body { overflow: hidden !important; }
            `}</style>
        </div>
    );
}
