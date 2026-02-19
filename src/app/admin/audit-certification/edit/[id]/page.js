"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiFileText, FiUploadCloud, FiCalendar, FiArrowLeft, FiEdit, FiShield, FiTag, FiType } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function EditAuditCertificationPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { setLoading } = useLoading();
  const [file, setFile] = useState(null);
  const [existingPdf, setExistingPdf] = useState(null);

  const [form, setForm] = useState({
    category: "",
    year: "",
    title: "",
    author: "Admin",
  });

  const [years, setYears] = useState([]);

  useEffect(() => {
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
      const res = await fetch(`/api/admin/audit-certification/${id}`);
      if (res.ok) {
        const result = await res.json();
        const data = result.data;
        setForm({
          category: data.category,
          year: data.year || "",
          title: data.title || "",
          author: data.author,
        });
        setExistingPdf(data.pdf_url);
      } else {
        Swal.fire("Error", "Failed to load record", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        Swal.fire("Invalid File", "Please upload a PDF file only", "warning");
        return;
      }
      setFile(selectedFile);
    }
  };

  const updateRecord = async () => {
    const fd = new FormData();
    fd.append("category", form.category);
    fd.append("year", form.year);
    fd.append("title", form.title);
    fd.append("author", form.author);
    if (file) fd.append("pdf", file);

    setLoading(true);

    try {
      const res = await fetch(`/api/admin/audit-certification/${id}`, {
        method: "PUT",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({ title: "Updated!", text: "Record updated successfully", icon: "success", confirmButtonColor: "#234E70" });
        router.push("/admin/audit-certification/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to update record", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-full bg-slate-50 p-6 flex flex-col items-center justify-center overflow-hidden">
      <div className="max-w-4xl w-full flex flex-col space-y-4">
        
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-[#234E70] transition-colors font-black uppercase text-[10px] tracking-widest"
        >
          <FiArrowLeft size={16} /> Back
        </button>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col">
          
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-6 text-white shrink-0">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md border border-white/10">
                <FiEdit size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight uppercase leading-none">Edit Record</h1>
                <h2 className="text-white/70 mt-1 font-bold text-[10px] tracking-widest uppercase italic">{form.category}</h2>
              </div>
            </div>
          </div>

          <div className="p-10 flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* File Side */}
              <div className="lg:col-span-5 space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Update Document (PDF)</label>
                <div 
                  className="aspect-[4/3] rounded-[2rem] border-3 border-dashed border-slate-100 bg-slate-50/50 flex flex-col items-center justify-center cursor-pointer group hover:bg-white hover:border-[#0097B2]/30 transition-all shadow-inner"
                  onClick={() => document.getElementById('pdfInput').click()}
                >
                  {file ? (
                    <div className="text-center p-6 scale-in-center">
                      <FiFileText className="h-12 w-12 text-[#234E70] mx-auto mb-3" />
                      <p className="text-xs font-black text-slate-700 truncate max-w-[150px]">{file.name}</p>
                    </div>
                  ) : (
                    <div className="text-center p-6">
                      <FiUploadCloud className="h-12 w-12 text-slate-300 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Replace PDF</p>
                    </div>
                  )}
                  <input id="pdfInput" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                </div>
              </div>

              {/* Form Side */}
              <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
                
                {form.category === "Utilization Statements" && (
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <FiType className="text-[#0097B2]" /> Statement Name
                        </label>
                        <input
                            type="text"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-[#0097B2]/30 outline-none transition-all font-bold text-slate-700 text-sm"
                        />
                    </div>
                )}

                {form.year && (
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <FiCalendar className="text-[#0097B2]" /> Academic Year
                        </label>
                        <select
                            value={form.year}
                            onChange={(e) => setForm({ ...form, year: e.target.value })}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-[#0097B2]/30 outline-none transition-all font-bold text-slate-700 text-sm cursor-pointer"
                        >
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                    </div>
                )}

                <div className="pt-6 flex gap-3">
                  <button
                    onClick={() => router.back()}
                    className="flex-1 px-6 py-4 border-2 border-slate-100 text-slate-400 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={updateRecord}
                    className="flex-[2] px-6 py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transition-all text-[11px] uppercase tracking-widest"
                  >
                    Update Record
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
