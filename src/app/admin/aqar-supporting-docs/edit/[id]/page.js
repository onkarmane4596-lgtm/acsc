"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { 
  FiUploadCloud, FiCheck, FiX, FiArrowLeft, FiFileText, 
  FiLayers, FiActivity, FiTag, FiType, FiCalendar,
  FiEdit3, FiChevronRight, FiDatabase
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";
import Link from "next/link";

export default function EditAQARSupportingDocPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { setLoading } = useLoading();
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({
    year: "",
    criterion_title: "",
    criteria_subpoint: "",
    metric_no: "",
    metric_description: "",
  });
  const [years, setYears] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchRecord();
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
  }, [id]);

  const fetchRecord = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/aqar-supporting-docs/${id}`);
      if (res.ok) {
        const result = await res.json();
        setFormData(result.data);
      }
    } catch (error) {
       console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf") {
        Swal.fire("Type Error", "Only PDF assets are allowed.", "warning");
        return;
      }
      setSelectedFile(file);
    }
  };

  const updateDocument = async () => {
    const fd = new FormData();
    fd.append("year", formData.year);
    fd.append("criterion_title", formData.criterion_title);
    fd.append("criteria_subpoint", formData.criteria_subpoint);
    fd.append("metric_no", formData.metric_no);
    fd.append("metric_description", formData.metric_description);
    if (selectedFile) fd.append("pdf", selectedFile);

    setLoading(true);
    try {
      const res = await fetch(`/api/admin/aqar-supporting-docs/${id}`, { method: "PUT", body: fd });
      if (res.ok) {
        setLoading(false);
        await Swal.fire({ title: "Updated", text: "Registry adjusted.", icon: "success", timer: 1000, showConfirmButton: false });
        router.push("/admin/aqar-supporting-docs/manage");
      } else {
        setLoading(false);
        Swal.fire("Link Error", "Registry server rejected update.", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("System Fault", "Failed to commit record.", "error");
    }
  };

  if (!mounted) return null;

  return (
    <div className="h-[calc(100vh-80px)] bg-[#F8FAFC] p-4 lg:p-6 flex flex-col items-center justify-center overflow-hidden">
        
        <div className="max-w-5xl w-full flex flex-col h-full max-h-[600px] gap-4">
            
            {/* Header Terminal */}
            <div className="flex items-center justify-between px-2 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white border border-slate-100 rounded-xl shadow-xl flex items-center justify-center text-[#234E70]">
                        <FiEdit3 size={20} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase leading-none italic">Modify Archive</h1>
                        <p className="text-[8px] text-slate-400 font-bold mt-1 uppercase tracking-[0.3em] flex items-center gap-1.5 leading-none">
                            <FiDatabase size={10} /> RECORD_INDEX: {id} // SYNC_ACTIVE
                        </p>
                    </div>
                </div>
                <Link href="/admin/aqar-supporting-docs/manage" className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 text-slate-400 hover:text-[#234E70] rounded-lg text-[9px] font-black uppercase tracking-widest transition-all">
                    <FiArrowLeft /> Return to Index
                </Link>
            </div>

            <div className="flex-1 bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-50 overflow-hidden flex flex-col lg:flex-row">
                
                {/* Left Side: Payload Override (35%) */}
                <div className="lg:w-[35%] bg-slate-50/50 border-r border-slate-100 p-6 flex flex-col justify-center">
                    <label className="block text-[8px] font-black text-slate-400 tracking-[0.2em] uppercase mb-4 text-center">OVERRIDE_ARTIFACT</label>
                    <div 
                        className={`
                            relative flex-1 max-h-[250px] border-2 border-dashed rounded-[1.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                            ${selectedFile ? "border-emerald-400 bg-white shadow-inner" : "border-slate-200 bg-white/60 hover:border-[#0097B2]"}
                        `}
                        onClick={() => document.getElementById('file-upload').click()}
                    >
                        {selectedFile ? (
                            <div className="text-center p-4">
                                <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-emerald-100">
                                    <FiCheck size={28} />
                                </div>
                                <p className="text-[10px] font-black text-slate-800 line-clamp-1 px-4">{selectedFile.name}</p>
                            </div>
                        ) : (
                            <div className="text-center p-4 opacity-40 group-hover:opacity-100 transition-opacity">
                                <FiUploadCloud className="h-14 w-14 text-slate-300 mx-auto mb-3" />
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest uppercase">New Payload</p>
                            </div>
                        )}
                        <input id="file-upload" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                    </div>
                </div>

                {/* Right Side: Registry Parameters (65%) */}
                <div className="lg:w-[65%] p-8 flex flex-col justify-center gap-4 bg-white relative">
                    <div className="max-w-lg mx-auto w-full space-y-4">
                        
                        <div className="space-y-1.5">
                            <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                <FiCalendar className="text-blue-500" /> Session Assignment
                            </label>
                            <div className="relative">
                                <select
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 outline-none font-bold text-slate-800 appearance-none cursor-pointer text-xs"
                                >
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                                <FiChevronRight size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 rotate-90" />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                <FiLayers className="text-blue-500" /> Criterion Head
                            </label>
                            <input
                                type="text"
                                name="criterion_title"
                                value={formData.criterion_title}
                                onChange={handleChange}
                                className="w-full h-11 bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 outline-none font-bold text-slate-800 text-xs shadow-inner"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                              <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                  <FiTag className="text-blue-500" /> Metric ID
                              </label>
                              <input
                                  type="text"
                                  name="metric_no"
                                  value={formData.metric_no}
                                  onChange={handleChange}
                                  className="w-full h-11 bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 outline-none font-bold text-slate-800 tracking-widest text-center text-xs shadow-inner"
                              />
                          </div>

                          <div className="space-y-1.5">
                              <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                  <FiActivity className="text-blue-500" /> Subpoint Header
                              </label>
                              <input
                                  type="text"
                                  name="criteria_subpoint"
                                  value={formData.criteria_subpoint}
                                  onChange={handleChange}
                                  className="w-full h-11 bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 outline-none font-bold text-slate-800 text-xs shadow-inner"
                              />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                <FiType className="text-blue-500" /> Payload Summary
                            </label>
                            <input
                                type="text"
                                name="metric_description"
                                value={formData.metric_description}
                                onChange={handleChange}
                                className="w-full h-11 bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#234E70] rounded-xl px-4 outline-none font-bold text-slate-800 text-xs shadow-inner"
                            />
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button
                                onClick={() => router.back()}
                                className="flex-1 py-3 bg-slate-50 text-slate-400 rounded-xl font-black uppercase text-[9px] tracking-widest hover:bg-slate-100 transition-all text-center active:scale-95"
                            >
                                Discard_Changes
                            </button>
                            <button
                                onClick={updateDocument}
                                className="flex-[2] py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 transition-all text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95"
                            >
                                <FiCheck size={16} /> UPD_VAULT_ARTIFACT
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                body { overflow: hidden !important; }
            `}</style>
        </div>
    </div>
  );
}
