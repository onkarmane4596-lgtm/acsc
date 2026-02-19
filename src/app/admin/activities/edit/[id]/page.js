"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { FiImage, FiUploadCloud, FiCalendar, FiType, FiArrowLeft, FiEdit, FiActivity } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function EditActivityPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { setLoading } = useLoading();
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [existingPhoto, setExistingPhoto] = useState(null);

  const [form, setForm] = useState({
    name: "",
    year: "",
    activity_type: "",
    custom_activity: "",
    activity_date: "",
    author: "Admin",
  });

  const [years, setYears] = useState([]);
  const [activityTypes, setActivityTypes] = useState([]);

  useEffect(() => {
    fetchActivity();
    
    const currentYear = new Date().getFullYear();
    const tempYears = [];
    for (let i = currentYear - 3; i <= currentYear + 7; i++) {
      tempYears.push(`${i}-${i + 1}`);
    }
    setYears(tempYears);
    
    fetchActivityTypes();
  }, [id]);

  const fetchActivityTypes = async () => {
    try {
      const res = await fetch("/api/admin/activities/types");
      const result = await res.json();
      if (result.success) {
        setActivityTypes(result.data);
      }
    } catch (error) {
      console.log("Types fetch failed");
    }
  };

  const fetchActivity = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/activities/${id}`);
      if (res.ok) {
        const result = await res.json();
        const data = result.data;
        
        let initialType = data.activity_type;
        let initialCustom = "";
        
        // Custom logic to handle types already in fetchActivityTypes result
        setForm({
          name: data.name,
          year: data.year,
          activity_type: initialType,
          custom_activity: initialCustom,
          activity_date: data.activity_date.split('T')[0],
          author: data.author,
        });
        setExistingPhoto(data.photo_url);
      } else {
        Swal.fire("Error", "Failed to load activity", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const updateActivity = async () => {
    const finalType = form.activity_type === "Other" ? form.custom_activity : form.activity_type;

    if (!form.name || !form.year || !finalType || !form.activity_date) {
      Swal.fire("Missing Fields", "Please provide name, year, type and date", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("year", form.year);
    fd.append("activity_type", finalType);
    fd.append("activity_date", form.activity_date);
    fd.append("author", form.author);
    if (photo) {
      fd.append("photo", photo);
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/admin/activities/${id}`, {
        method: "PUT",
        body: fd,
      });

      if (res.ok) {
        setLoading(false);
        Swal.fire({
          title: "Updated!",
          text: "Activity updated successfully",
          icon: "success",
          confirmButtonColor: "#234E70"
        });
        router.push("/admin/activities/manage");
      } else {
        setLoading(false);
        const data = await res.json();
        Swal.fire("Error", data.error || "Failed to update activity", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Connection failed", "error");
    }
  };

  return (
    <div className="h-full bg-slate-50 p-2 md:p-4 flex items-center justify-center overflow-hidden font-sans">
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
                <h1 className="text-xl font-black tracking-tight uppercase leading-none">Edit Activity</h1>
                <p className="text-white/70 mt-0.5 font-medium text-[10px] tracking-wide italic leading-none">Modify activity details and photos</p>
              </div>
            </div>
          </div>

          <div className="p-5 flex-1 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start h-full">
              
              {/* Photo Upload (Left) */}
              <div className="md:col-span-12 lg:col-span-5 space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Update Activity Photo (Optional)</label>
                <div 
                  className="aspect-square md:aspect-[4/3] rounded-[24px] border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center overflow-hidden hover:border-[#0097B2]/30 hover:bg-[#0097B2]/5 transition-all cursor-pointer group relative"
                  onClick={() => document.getElementById('photoInput').click()}
                >
                  {preview ? (
                     <img src={preview} alt="Preview" className="w-full h-full object-cover animate-in fade-in" />
                  ) : existingPhoto ? (
                    <div className="relative w-full h-full group">
                       <img src={existingPhoto} alt="Current" className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-opacity" />
                       <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <span className="text-[10px] font-black text-[#234E70] bg-white/90 px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">Change Photo</span>
                       </div>
                    </div>
                  ) : (
                    <div className="text-center p-4">
                      <FiUploadCloud className="h-8 w-8 text-[#0097B2] mx-auto mb-2" />
                      <p className="text-xs font-black text-slate-700">Add Photo</p>
                    </div>
                  )}
                  <input id="photoInput" type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                </div>
              </div>

              {/* Form Fields (Right) */}
              <div className="md:col-span-12 lg:col-span-7 space-y-4 overflow-y-auto max-h-[380px] admin-scrollbar pr-2">
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <FiType className="text-[#0097B2]" /> Activity Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none text-base font-bold text-slate-800 shadow-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                        <FiActivity className="text-[#0097B2]" /> Category
                      </label>
                      <select
                        value={activityTypes.includes(form.activity_type) ? form.activity_type : "Other"}
                        onChange={(e) => {
                            if(e.target.value === "Other") {
                                setForm({ ...form, activity_type: "Other", custom_activity: form.activity_type === "Other" ? "" : form.activity_type });
                            } else {
                                setForm({ ...form, activity_type: e.target.value });
                            }
                        }}
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none bg-slate-50/50 font-bold text-slate-700 text-sm cursor-pointer"
                      >
                        {activityTypes.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                        <option value="Other">Other (Edit/New)</option>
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

                  {(form.activity_type === "Other" || !activityTypes.includes(form.activity_type)) && (
                     <div className="space-y-1.5 animate-in slide-in-from-top-2 duration-300">
                        <label className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-[0.2em]">
                          Type Activity Category
                        </label>
                        <input
                          type="text"
                          value={form.activity_type === "Other" ? form.custom_activity : form.activity_type}
                          onChange={(e) => {
                              if(form.activity_type === "Other") setForm({...form, custom_activity: e.target.value});
                              else setForm({...form, activity_type: e.target.value});
                          }}
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#0097B2]/20 focus:border-[#0097B2]/40 transition-all outline-none text-base font-bold text-slate-800 shadow-sm"
                        />
                     </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                       Activity Date
                    </label>
                    <input
                      type="date"
                      value={form.activity_date}
                      onChange={(e) => setForm({ ...form, activity_date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-[#0097B2]/40 transition-all outline-none font-bold text-slate-800 text-sm"
                    />
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button
                      onClick={() => router.back()}
                      className="flex-1 px-4 py-3 border-2 border-slate-100 text-slate-400 rounded-xl font-black hover:bg-slate-50 transition-all text-[10px] uppercase tracking-widest"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={updateActivity}
                      className="flex-[2] px-4 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black shadow-lg shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 transform hover:scale-[1.01] transition-all text-[10px] uppercase tracking-[0.15em]"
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
