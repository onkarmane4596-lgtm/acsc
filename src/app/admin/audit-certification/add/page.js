"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiFileText, FiUploadCloud, FiCalendar, FiArrowLeft, FiCheck, FiX, FiShield, FiTag, FiType } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

const TABS = [
  { id: "Audited Statements", icon: <FiFileText /> },
  { id: "ISO Certification", icon: <FiShield /> },
  { id: "NIRF", icon: <FiTag /> },
  { id: "AISHE", icon: <FiTag /> },
  { id: "Academic Audit", icon: <FiShield />, label: "Academic Audit (Shivaji University)" },
  { id: "Utilization Statements", icon: <FiFileText /> }
];

export default function AddAuditCertificationPage() {
  const router = useRouter();
  const { setLoading } = useLoading();
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    category: TABS[0].id,
    year: "",
    title: "", // Dedicated for Utilization Statements name
    author: "Admin",
  });

  const [years, setYears] = useState([]);

  useEffect(() => {
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
    setForm(prev => ({ ...prev, year: `${currentYear}-${currentYear + 1}` }));
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setForm(prev => ({
        ...prev,
        category: tabId,
        title: "", // Clear title when switching tabs
        year: (tabId === "ISO Certification" || tabId === "Utilization Statements") ? "" : prev.year || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        Swal.fire("Invalid File", "Please upload a PDF file only", "warning");
        return;
      }
      if (selectedFile.size > 20 * 1024 * 1024) {
        Swal.fire("File Too Large", "File size should be less than 20MB", "warning");
        return;
      }
      setFile(selectedFile);
    }
  };

  const saveRecord = async () => {
    // Validation logic based on tab
    if (activeTab === "Utilization Statements" && !form.title) {
        Swal.fire("Missing Name", "Please enter the name for Utilization Statement", "warning");
        return;
    }
    
    const needsYear = !["ISO Certification", "Utilization Statements"].includes(activeTab);
    if (needsYear && !form.year) {
        Swal.fire("Missing Year", "Please select an academic year", "warning");
        return;
    }

    if (!file) {
      Swal.fire("Missing PDF", "Please upload the document PDF", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("category", activeTab);
    fd.append("year", needsYear ? form.year : "");
    fd.append("title", activeTab === "Utilization Statements" ? form.title : "");
    fd.append("author", form.author);
    fd.append("pdf", file);

    setLoading(true);

    try {
      const res = await fetch("/api/admin/audit-certification", {
        method: "POST",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Added!", text: "Record added successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/audit-certification/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to add record", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] bg-[#F0F4F8] flex items-center justify-center p-6 overflow-hidden">
        <div className="max-w-6xl w-full flex flex-col h-full max-h-[700px]">
            
            {/* Header */}
            <div className="flex items-end justify-between mb-4 px-2">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                            <FiShield size={20} />
                        </div>
                        <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Audit & Certification</h1>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Official Compliance Archive</p>
                </div>
                <Link href="/admin/audit-certification/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                    <FiArrowLeft /> Back to Manage
                </Link>
            </div>

            {/* Tabs Top Navigation */}
            <div className="flex items-center gap-2 mb-6 bg-slate-100/50 p-1.5 rounded-[1.5rem] border border-slate-200 overflow-x-auto no-scrollbar shadow-inner">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        className={`
                            whitespace-nowrap flex items-center gap-2 px-5 py-3 rounded-[1.1rem] text-[10px] font-black uppercase tracking-widest transition-all
                            ${activeTab === tab.id 
                                ? "bg-white text-[#234E70] shadow-md border border-slate-100" 
                                : "text-slate-400 hover:text-slate-600 hover:bg-white/50"}
                        `}
                    >
                        {tab.icon}
                        {tab.label || tab.id}
                    </button>
                ))}
            </div>

            {/* Main Content Card */}
            <div className="flex-1 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* PDF Side (40%) */}
                <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col relative group">
                    
                    {/* Category Title Label */}
                    <div className="mb-6">
                        <div className="inline-flex items-center gap-2 py-1.5 px-3 bg-blue-100/50 rounded-xl border border-blue-200/50">
                            <FiFileText size={12} className="text-[#0097B2]" />
                            <span className="text-[10px] font-black text-[#234E70] uppercase tracking-wider">{activeTab} PDF Document</span>
                        </div>
                    </div>

                    <div 
                        className={`
                            relative flex-1 border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${file ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                        `}
                        onClick={() => document.getElementById('pdf-input').click()}
                    >
                        <input id="pdf-input" type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
                        
                        {file ? (
                            <div className="text-center p-6 animate-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
                                    <FiCheck size={36} />
                                </div>
                                <p className="text-xs font-black text-[#234E70] line-clamp-2 px-4 mb-2">{file.name}</p>
                                <div className="inline-flex py-1 px-3 bg-slate-100 rounded-full text-[9px] font-black text-slate-500 uppercase">
                                    {(file.size / (1024 * 1024)).toFixed(2)} MB PDF
                                </div>
                            </div>
                        ) : (
                            <div className="text-center p-6 space-y-4">
                                <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                    <FiUploadCloud size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-slate-700">Drop {activeTab} PDF</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">PDF only, max 20MB</p>
                                </div>
                                <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse Files</button>
                            </div>
                        )}

                        {file && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                className="absolute bottom-4 p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors shadow-lg"
                            >
                                <FiX size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Form Side (60%) */}
                <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-8">
                    
                    <div className="space-y-6">
                        {/* Conditional Rendering Based on Active Tab */}
                        
                        {/* Title Box for Utilization Statements */}
                        {activeTab === "Utilization Statements" && (
                            <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiType className="text-[#0097B2]" /> Statement Name / Purpose *
                                </label>
                                <input
                                    required
                                    type="text"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    placeholder="e.g. Sports Equipment Fund 2026"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                        )}

                        {/* Year Selection for most tabs */}
                        {!["ISO Certification", "Utilization Statements"].includes(activeTab) && (
                            <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                    <FiCalendar className="text-[#0097B2]" /> Academic Year *
                                </label>
                                <select
                                    required
                                    value={form.year}
                                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                                >
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                        )}

                        {/* Special Case: ISO Certification just needs PDF */}
                        {activeTab === "ISO Certification" && (
                            <div className="flex flex-col items-center justify-center py-10 text-center animate-in zoom-in duration-300">
                                <div className="w-16 h-16 bg-blue-50 text-[#0097B2] rounded-full flex items-center justify-center mb-4 border border-blue-100">
                                    <FiShield size={28} />
                                </div>
                                <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest">ISO Document Upload</h3>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-1 max-w-[200px]">ISO certifications are current documents and don't require academic year.</p>
                            </div>
                        )}
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-6 flex gap-4">
                        <button
                            onClick={() => router.back()}
                            type="button"
                            className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={saveRecord}
                            className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            <FiCheck size={18} /> Save Record
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
