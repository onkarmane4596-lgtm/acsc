"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiImage, FiFileText, FiUploadCloud, FiCalendar, FiType, FiArrowLeft, FiEdit } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function EditNewspaperPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { setLoading } = useLoading();
  const [uploadType, setUploadType] = useState("pdf");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [existingFile, setExistingFile] = useState(null);
  const [existingFileType, setExistingFileType] = useState(null);

  const [form, setForm] = useState({
    title: "",
    news_date: "",
    author: "Admin",
  });

  useEffect(() => {
    fetchNewspaper();
  }, [id]);

  const fetchNewspaper = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/newspapers/${id}`);
      if (res.ok) {
        const data = await res.json();
        setForm({
          title: data.title,
          news_date: data.news_date.split("T")[0],
          author: data.author,
        });
        setExistingFile(data.file_path);
        setExistingFileType(data.file_type);
        setUploadType(data.file_type);
        if (data.file_type === "image") {
          setPreview(data.file_path);
        }
      } else {
        Swal.fire("Error", "Failed to load newspaper", "error");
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
      if (selectedFile.size > 20 * 1024 * 1024) {
        Swal.fire("File Too Large", "File size should be less than 20MB", "warning");
        return;
      }
      setFile(selectedFile);
      if (selectedFile.type.startsWith("image/")) {
        setPreview(URL.createObjectURL(selectedFile));
        setUploadType("image");
      } else {
        setPreview(null);
        setUploadType("pdf");
      }
    }
  };

  const updateNewspaper = async () => {
    if (!form.title || !form.news_date) {
      Swal.fire("Missing Fields", "Please provide all required fields", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("news_date", form.news_date);
    fd.append("author", form.author);
    fd.append("existing_file", existingFile);
    fd.append("existing_file_type", existingFileType);
    
    if (file) {
      fd.append("file", file);
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/admin/newspapers/${id}`, {
        method: "PUT",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({
          title: "Updated!",
          text: "Newspaper updated successfully",
          icon: "success",
          confirmButtonColor: "#234E70"
        });
        router.push("/admin/newspapers/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to update newspaper", "error");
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
                <h1 className="text-xl font-black tracking-tight uppercase leading-none">Edit Newspaper</h1>
                <p className="text-white/70 mt-0.5 font-medium text-[10px] tracking-wide italic leading-none">Update daily news paper details</p>
              </div>
            </div>
          </div>

          <div className="p-5 flex-1 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full items-start">
              
              {/* File Upload (Left) */}
              <div className="md:col-span-12 lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Upload Type</label>
                  <div className="flex p-1 bg-slate-100/50 rounded-xl border border-slate-200 shadow-inner">
                    <button
                      onClick={() => { setUploadType("pdf"); if(existingFileType != "pdf") { setFile(null); setPreview(null); } }}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-black transition-all ${uploadType === "pdf" ? "bg-white text-[#234E70] shadow-sm" : "text-slate-500"}`}
                    >
                      <FiFileText size={14} /> PDF
                    </button>
                    <button
                      onClick={() => { setUploadType("image"); if(existingFileType != "image") { setFile(null); setPreview(null); } }}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-black transition-all ${uploadType === "image" ? "bg-white text-[#234E70] shadow-sm" : "text-slate-500"}`}
                    >
                      <FiImage size={14} /> Image
                    </button>
                  </div>
                </div>

                <div 
                  className="aspect-square md:aspect-[4/3] rounded-[24px] border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center overflow-hidden hover:border-[#0097B2]/30 hover:bg-[#0097B2]/5 transition-all cursor-pointer group relative"
                  onClick={() => document.getElementById(uploadType === 'image' ? 'imageInput' : 'pdfInput').click()}
                >
                  {file ? (
                    uploadType === "image" ? (
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center p-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto shadow-lg mb-3">
                          <FiFileText className="h-6 w-6 text-red-500" />
                        </div>
                        <p className="text-xs font-black text-slate-700 truncate max-w-[120px]">{file.name}</p>
                      </div>
                    )
                  ) : existingFile && uploadType === existingFileType ? (
                    existingFileType === "image" ? (
                      <img src={existingFile} alt="Existing" className="w-full h-full object-cover opacity-70" />
                    ) : (
                      <div className="text-center p-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto shadow-lg mb-3">
                          <FiFileText className="h-6 w-6 text-slate-400" />
                        </div>
                        <p className="text-xs font-black text-slate-500 truncate max-w-[120px]">Existing PDF</p>
                      </div>
                    )
                  ) : (
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto shadow-lg mb-3 group-hover:scale-110 transition-transform">
                        <FiUploadCloud className="h-6 w-6 text-[#0097B2]" />
                      </div>
                      <p className="text-xs font-black text-slate-700">Select New {uploadType}</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-[10px] font-black uppercase tracking-widest">Change File</span>
                  </div>
                  <input id="imageInput" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  <input id="pdfInput" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                </div>
              </div>

              {/* Form Fields (Right) */}
              <div className="md:col-span-12 lg:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiType className="text-[#0097B2]" /> News Title
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g., Lokmat - 25 March 2026"
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none text-base font-bold text-slate-800 placeholder:font-medium placeholder:text-slate-300"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiCalendar className="text-[#0097B2]" /> News Date
                    </label>
                    <input
                      type="date"
                      value={form.news_date}
                      onChange={(e) => setForm({ ...form, news_date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none bg-slate-50/50 font-bold text-slate-700 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => router.back()}
                    className="flex-1 px-4 py-3 border-2 border-slate-100 text-slate-400 rounded-xl font-black hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={updateNewspaper}
                    className="flex-[2] px-4 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transform hover:scale-[1.01] transition-all text-xs uppercase tracking-[0.15em]"
                  >
                    Update Paper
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
