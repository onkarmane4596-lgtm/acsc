
"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
    FiUserPlus, 
    FiArrowLeft, 
    FiSave, 
    FiImage, 
    FiBriefcase, 
    FiHash, 
    FiMail, 
    FiPhone, 
    FiCheck,
    FiInfo,
    FiUser
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function AddFacultyPage() {
    const router = useRouter();
    const { setLoading: setGlobalLoading } = useLoading();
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

    useEffect(() => {
        fetch("/api/admin/departments/list")
            .then((res) => res.json())
            .then(setDepartments);
    }, []);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                Swal.fire("File Too Large", "Image size should be less than 2MB", "warning");
                return;
            }
            setPhoto(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const save = async () => {
        if (!form.dept_id || !form.name) {
            Swal.fire({
                icon: "warning",
                title: "Missing Fields",
                text: "Department and Name are required",
                confirmButtonColor: "#234E70",
            });
            return;
        }

        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        if (photo) fd.append("image", photo);

        setGlobalLoading(true);

        try {
            const res = await fetch("/api/admin/faculty", {
                method: "POST",
                body: fd,
            });

            if (res.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: "Faculty member registered successfully",
                    confirmButtonColor: "#234E70",
                });
                router.push("/admin/faculty/manage");
            } else {
                const data = await res.json();
                Swal.fire("Error", data.error || "Failed to register", "error");
            }
        } catch (error) {
            Swal.fire("Error", "Network error", "error");
        } finally {
            setGlobalLoading(false);
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] bg-[#F0F4F8] flex items-center justify-center p-6 overflow-hidden text-nowrap">
            <div className="max-w-5xl w-full flex flex-col h-full max-h-[600px]">
                
                {/* Header Section */}
                <div className="flex items-end justify-between mb-4 px-2 shrink-0">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                                <FiUserPlus size={20} />
                            </div>
                            <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Register</h1>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">New Faculty Member</p>
                    </div>
                    <Link href="/admin/faculty/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                        <FiArrowLeft /> Back to List
                    </Link>
                </div>

                {/* Main Content Card */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:row md:flex-row">
                    
                    {/* Left Panel: Photo Selection (40%) */}
                    <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col justify-center relative group">
                        <div className="absolute top-6 left-8 flex items-center gap-1.5 py-1 px-2.5 bg-blue-100/50 rounded-full">
                            <FiInfo size={10} className="text-[#0097B2]" />
                            <span className="text-[8px] font-black text-[#234E70] uppercase tracking-tighter">Square Photo Preferred</span>
                        </div>

                        <div 
                            className={`
                                relative flex-1 max-h-[300px] border-3 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                                ${preview ? "border-[#0097B2] bg-white shadow-inner" : "border-slate-200 bg-white/50 hover:border-[#0097B2]/40 hover:bg-white"}
                            `}
                            onClick={() => document.getElementById('photoInput').click()}
                        >
                            {preview ? (
                                <div className="w-full h-full p-2 animate-in zoom-in duration-300">
                                    <img src={preview} alt="Faculty" className="w-full h-full object-cover rounded-[2rem]" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <p className="text-white text-[10px] font-black uppercase tracking-widest">Change Photo</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-6 space-y-4">
                                    <div className="w-20 h-20 bg-blue-50 text-[#0097B2] rounded-3xl flex items-center justify-center mx-auto border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                                        <FiImage size={32} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-slate-700">Add Photo</p>
                                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-1">Portrait (Max 2MB)</p>
                                    </div>
                                    <button type="button" className="px-5 py-2 bg-[#234E70] text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#234E70]/20">Browse</button>
                                </div>
                            )}
                            <input id="photoInput" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                        </div>
                    </div>

                    {/* Right Panel: Form Fields (60%) */}
                    <div className="md:w-[60%] p-10 flex flex-col justify-center space-y-4">
                        
                        <div className="space-y-1.5">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">
                                <FiHash size={12} className="text-[#0097B2]" /> Institutional Stream *
                            </label>
                            <select
                                name="dept_id"
                                value={form.dept_id}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                            >
                                <option value="">Select Department...</option>
                                {departments.map((d) => (
                                    <option key={d.id} value={d.id}>{d.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">
                                <FiUser size={12} className="text-[#0097B2]" /> Full Legal Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. Dr. Rajesh Deshmukh"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1 flex items-center gap-2">
                                    <FiBriefcase size={12} className="text-[#0097B2]" /> Designation
                                </label>
                                <input
                                    type="text"
                                    name="designation"
                                    value={form.designation}
                                    onChange={handleChange}
                                    placeholder="Assistant Professor"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Qualification</label>
                                <input
                                    type="text"
                                    name="qualification"
                                    value={form.qualification}
                                    onChange={handleChange}
                                    placeholder="Ph.D, SET, NET"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1 flex items-center gap-2">
                                    <FiMail size={12} className="text-[#0097B2]" /> Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="faculty@nagthane.ac.in"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1 flex items-center gap-2">
                                    <FiPhone size={12} className="text-[#0097B2]" /> Phone
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="+91 99000 00000"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-3 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Submit Actions */}
                        <div className="pt-4 flex items-end gap-4 overflow-visible">
                            <div className="w-[100px] shrink-0">
                                <label className="flex items-center gap-1 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                    <FiHash size={10} className="text-[#0097B2]" /> Order
                                </label>
                                <input
                                    type="number"
                                    name="display_order"
                                    value={form.display_order}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-100 focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-4 py-3.5 outline-none font-bold text-slate-700 shadow-sm text-sm"
                                />
                            </div>
                            <button
                                onClick={save}
                                className="flex-1 h-[52px] bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                            >
                                <FiCheck size={16} /> Register Profile Node
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
