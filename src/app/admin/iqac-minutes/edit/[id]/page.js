"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiFileText, FiUploadCloud, FiCalendar, FiArrowLeft, FiEdit, FiLayers } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function EditIQACMinutePage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { setLoading } = useLoading();
  const [file, setFile] = useState(null);
  const [existingPdf, setExistingPdf] = useState(null);

  const [form, setForm] = useState({
    type: "Minutes of IQAC",
    year: "",
    author: "Admin",
  });

  const [years, setYears] = useState([]);

  useEffect(() => {
    fetchDocument();
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
  }, [id]);

  const fetchDocument = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/iqac-minutes/${id}`);
      if (res.ok) {
        const result = await res.json();
        const data = result.data;
        setForm({
          type: data.type,
          year: data.year,
          author: data.author,
        });
        setExistingPdf(data.pdf_url);
      } else {
        Swal.fire("Error", "Failed to load document", "error");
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
      if (selectedFile.size > 20 * 1024 * 1024) {
        Swal.fire("File Too Large", "File size should be less than 20MB", "warning");
        return;
      }
      setFile(selectedFile);
    }
  };

  const updateDocument = async () => {
    if (!form.type || !form.year) {
      Swal.fire("Missing Fields", "Please provide all required fields", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("type", form.type);
    fd.append("year", form.year);
    fd.append("author", form.author);
    if (file) {
      fd.append("pdf", file);
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/admin/iqac-minutes/${id}`, {
        method: "PUT",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({
          title: "Updated!",
          text: "Document updated successfully",
          icon: "success",
          confirmButtonColor: "#234E70"
        });
        router.push("/admin/iqac-minutes/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to update document", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-full bg-slate-50 p-2 md:p-4 flex items-center justify-center overflow-hidden">
      <div className="max-w-4xl w-full max-h-full flex flex-col space-y-3">
        
        {/* Navigation */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-[#234E70] transition-colors font-black uppercase text-[10px] tracking-widest"
        >
          <FiArrowLeft size={16} /> Back
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-[24px] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col">
          
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-4 text-white shrink-0">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md border border-white/10">
                <FiEdit size={20} />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight uppercase leading-none">Edit IQAC Document</h1>
                <h2 className="text-white/70 mt-0.5 font-medium text-[10px] tracking-wide italic leading-none">Update minutes or reports</h2>
              </div>
            </div>
          </div>

          <div className="p-5 flex-1 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* File Upload (Left) */}
              <div className="md:col-span-12 lg:col-span-5 space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Upload New PDF (Optional)</label>
                <div 
                  className="aspect-square md:aspect-[4/3] rounded-[24px] border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center overflow-hidden hover:border-[#0097B2]/30 hover:bg-[#0097B2]/5 transition-all cursor-pointer group relative"
                  onClick={() => document.getElementById('pdfInput').click()}
                >
                  {file ? (
                    <div className="text-center p-4 animate-in fade-in zoom-in duration-300">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-slate-100 mb-3">
                        <FiFileText className="h-6 w-6 text-[#234E70]" />
                      </div>
                      <p className="text-xs font-black text-slate-700 truncate max-w-[140px]">{file.name}</p>
                      <span className="text-[9px] text-[#0097B2] font-black mt-2 inline-block px-3 py-1 bg-blue-50 rounded-full uppercase tracking-tighter">Change Again</span>
                    </div>
                  ) : existingPdf ? (
                    <div className="text-center p-4">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-slate-100 mb-3">
                        <FiFileText className="h-6 w-6 text-slate-400" />
                      </div>
                      <p className="text-xs font-black text-slate-500 truncate max-w-[140px]">Current PDF Attached</p>
                      <span className="text-[9px] text-[#0097B2] font-black mt-2 inline-block px-3 py-1 bg-blue-50 rounded-full uppercase tracking-tighter group-hover:bg-blue-100">Replace PDF</span>
                    </div>
                  ) : (
                    <div className="text-center p-4">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-slate-100 mb-3 group-hover:scale-110 transition-transform">
                        <FiUploadCloud className="h-6 w-6 text-[#0097B2]" />
                      </div>
                      <p className="text-xs font-black text-slate-700">Browse PDF File</p>
                    </div>
                  )}
                  <input id="pdfInput" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                </div>
              </div>

              {/* Form Fields (Right) */}
              <div className="md:col-span-12 lg:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiLayers className="text-[#0097B2]" /> Document Type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none bg-slate-50/50 font-bold text-slate-700 text-sm cursor-pointer"
                    >
                      <option value="Minutes of IQAC">Minutes of IQAC</option>
                      <option value="Action Taken Reports">Action Taken Reports</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiCalendar className="text-[#0097B2]" /> Academic Year
                    </label>
                    <select
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none bg-slate-50/50 font-bold text-slate-700 text-sm cursor-pointer"
                    >
                      {years.map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-8 flex gap-3">
                  <button
                    onClick={() => router.back()}
                    className="flex-1 px-4 py-3 border-2 border-slate-100 text-slate-400 rounded-xl font-black hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={updateDocument}
                    className="flex-[2] px-4 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transform hover:scale-[1.01] transition-all text-xs uppercase tracking-[0.15em]"
                  >
                    Update Document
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
