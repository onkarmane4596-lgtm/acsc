"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiCheck, FiX, FiArrowLeft, FiFileText, FiInfo, FiLayers, FiActivity, FiTag, FiType } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoading } from "@/context/LoadingContext";

export default function AddDvvDocumentPage() {
    const router = useRouter();
    const { setLoading } = useLoading();
    const [formData, setFormData] = useState({
        criteria: "",
        subpoint: "",
        metric_no: "",
        metric_name: "",
    });
    const [selectedFile, setSelectedFile] = useState(null);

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
            Swal.fire({
                icon: "warning",
                title: "File Required",
                text: "Please select a PDF document to upload.",
                confirmButtonColor: "#234E70",
            });
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            data.append("file", selectedFile);
            data.append("criteria", formData.criteria);
            data.append("subpoint", formData.subpoint);
            data.append("metric_no", formData.metric_no);
            data.append("metric_name", formData.metric_name);

            const res = await fetch("/api/admin/dvv-documents/add", {
                method: "POST",
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to upload document");
            }

            setLoading(false);
            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "DVV Supporting Document uploaded successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/dvv-documents/manage");

        } catch (error) {
            setLoading(false);
            console.error("Upload Error:", error);
            Swal.fire({
                icon: "error",
                title: "Upload Failed",
                text: error.message || "Something went wrong.",
                confirmButtonColor: "#234E70",
            });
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
                                <FiFileText size={20} />
                            </div>
                            <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add DVV Document</h1>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Validation & Verification Support</p>
                    </div>
                    <Link href="/admin/dvv-documents/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                        <FiArrowLeft /> Back to List
                    </Link>
                </div>

                {/* Main Content Card */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Left Panel: File Dropzone (40%) */}
                    <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                        <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                            <FiInfo size={10} className="text-[#0097B2]" />
                            <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Supportive PDF Only</span>
                        </div>

                        <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase mb-4 text-center">Document Upload</label>
                        
                        <div 
                            className={`
                                relative flex-1 max-h-[300px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                                ${selectedFile ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                            `}
                            onClick={() => document.getElementById('file-upload').click()}
                        >
                            <input id="file-upload" type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
                            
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
                    <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-5">
                        
                        {/* Criteria Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiLayers className="text-[#0097B2]" /> NAAC Criteria *
                            </label>
                            <select
                                required
                                name="criteria"
                                value={formData.criteria}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                            >
                                <option value="">Select Criteria</option>
                                <option value="CRITERION 1: Curriculum Design">CRITERION 1: Curriculum Design</option>
                                <option value="CRITERION 2: Faculty Resources">CRITERION 2: Faculty Resources</option>
                                <option value="CRITERION 3: Infrastructure">CRITERION 3: Infrastructure</option>
                                <option value="CRITERION 4: Financial Resources & Management">CRITERION 4: Financial Resources & Management</option>
                                <option value="CRITERION 5: Learning & Teaching">CRITERION 5: Learning & Teaching</option>
                                <option value="CRITERION 6: Extended Curricular Engagements">CRITERION 6: Extended Curricular Engagements</option>
                                <option value="CRITERION 7: Governance and Administration">CRITERION 7: Governance and Administration</option>
                                <option value="CRITERION 8: Student Outcomes">CRITERION 8: Student Outcomes</option>
                                <option value="CRITERION 9: Research & Innovation Outcomes">CRITERION 9: Research & Innovation Outcomes</option>
                                <option value="CRITERION 10: Sustainability Outcomes (Including Green Initiatives)">CRITERION 10: Sustainability Outcomes (Including Green Initiatives)</option>
                            </select>
                        </div>

                        {/* Subpoint & Metric No Grid */}
                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiActivity className="text-[#0097B2]" /> Subpoint (Indicator) *
                                </label>
                                <input
                                    required
                                    name="subpoint"
                                    value={formData.subpoint}
                                    onChange={handleChange}
                                    placeholder="e.g. 1.1"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiTag className="text-[#0097B2]" /> Metric No *
                                </label>
                                <input
                                    required
                                    name="metric_no"
                                    value={formData.metric_no}
                                    onChange={handleChange}
                                    placeholder="e.g. 1.1.1"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3.5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Metric Name */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiType className="text-[#0097B2]" /> Metric Description *
                            </label>
                            <input
                                required
                                name="metric_name"
                                value={formData.metric_name}
                                onChange={handleChange}
                                placeholder="Enter full metric name..."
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
                                onClick={handleSubmit}
                                className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                            >
                                <FiUpload size={18} /> Publish Supportive Doc
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
