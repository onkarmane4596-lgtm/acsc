"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { 
  FiUser, 
  FiChevronLeft, 
  FiSave, 
  FiImage, 
  FiMail, 
  FiPhone, 
  FiHash,
  FiBriefcase,
  FiLoader
} from "react-icons/fi";

export default function EditFacultyPage() {
  const { id } = useParams();
  const router = useRouter();

  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    dept_id: "",
    name: "",
    designation: "",
    qualification: "",
    email: "",
    phone: "",
    display_order: "0",
  });

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ---------- LOAD DATA ---------- */
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch("/api/admin/departments/list").then(res => res.json()),
      fetch(`/api/admin/faculty/get?id=${id}`).then(res => res.json()),
    ]).then(([depsData, faculty]) => {
      setDepartments(depsData);
      setForm({
        dept_id: faculty.dept_id,
        name: faculty.name,
        designation: faculty.designation || "",
        qualification: faculty.qualification || "",
        email: faculty.email || "",
        phone: faculty.phone || "",
        display_order: String(faculty.display_order || 0),
      });
      if (faculty.image_path) setPreview(faculty.image_path);
      setLoading(false);
    }).catch(err => {
        console.error(err);
        Swal.fire("Error", "Failed to load faculty record", "error");
        router.push("/admin/faculty/manage");
    });
  }, [id, router]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  /* ---------- UPDATE ---------- */
  const updateFaculty = async (e) => {
    e.preventDefault();
    if (!form.dept_id || !form.name) {
      Swal.fire("Required", "Department & Name required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("id", id);
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append("image", photo);

    Swal.fire({
      title: "Updating Faculty...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    try {
      const res = await fetch("/api/admin/faculty/update", {
        method: "POST",
        body: fd,
      });

      Swal.close();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Profile Updated",
          text: "Faculty details changed successfully",
          timer: 1600,
          showConfirmButton: false,
        });

        setTimeout(() => {
          router.replace("/admin/faculty/manage");
        }, 1600);
      } else {
        const err = await res.json();
        Swal.fire("Update Failed", err.error || "Something went wrong", "error");
      }
    } catch (error) {
      Swal.close();
      Swal.fire("Error", "Network error. Please try again.", "error");
    }
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 py-20">
        <FiLoader className="animate-spin text-[#0097B2]" size={40} />
        <p className="font-black text-[10px] uppercase tracking-widest mt-4">Loading Profile Data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-8 text-white flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-black tracking-tight uppercase">Edit Faculty Profile</h1>
                <p className="text-white/80 text-xs font-bold uppercase tracking-widest mt-1 italic">Updating record for {form.name}</p>
            </div>
            <Link href="/admin/faculty/manage" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all">
                <FiChevronLeft /> Back
            </Link>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 grid md:grid-cols-2 gap-8">
            
            {/* Left Panel: Photo */}
            <div className="space-y-6">
                <div>
                   <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                     <FiHash className="text-[#0097B2]" /> Faculty Photograph
                   </label>
                   <div 
                       className={`relative aspect-square border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all overflow-hidden ${preview ? "border-[#0097B2]" : "border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer"}`}
                       onClick={() => document.getElementById('photo-input').click()}
                   >
                       <input id="photo-input" type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                       {preview ? (
                           <div className="w-full h-full relative group">
                               <img src={preview} className="w-full h-full object-cover" />
                               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                                   <span className="text-white text-[10px] font-black uppercase tracking-widest">Change Photo</span>
                               </div>
                           </div>
                       ) : (
                           <div className="text-center space-y-2">
                               <FiImage className="mx-auto text-slate-300" size={32} />
                               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Click to upload photo</p>
                           </div>
                       )}
                   </div>
                </div>

                <div>
                   <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                     <FiHash className="text-[#0097B2]" /> Display Priority
                   </label>
                   <input
                     type="number"
                     name="display_order"
                     value={form.display_order}
                     onChange={handleChange}
                     className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                   />
                </div>
            </div>

            {/* Right Panel: Form Fields */}
            <form onSubmit={updateFaculty} className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                    <FiHash className="text-[#0097B2]" /> Parent Department *
                  </label>
                  <select
                      name="dept_id"
                      value={form.dept_id}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                      required
                  >
                      <option value="">Choose Department...</option>
                      {departments.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                  </select>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                        <FiUser className="text-[#0097B2]" /> Full Name *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        required
                    />
                </div>

                <div>
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                        <FiBriefcase className="text-[#0097B2]" /> Designation
                    </label>
                    <input
                        type="text"
                        name="designation"
                        value={form.designation}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                    />
                </div>

                <div>
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                        Qualification
                    </label>
                    <input
                        type="text"
                        name="qualification"
                        value={form.qualification}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiMail className="text-[#0097B2]" /> Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        />
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                            <FiPhone className="text-[#0097B2]" /> Phone
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                        />
                    </div>
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl py-4 font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-3 active:scale-95"
                    >
                        <FiSave size={18} /> Update Profile
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
}
