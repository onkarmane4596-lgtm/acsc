
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { FiPlusCircle, FiArrowLeft, FiLayers, FiType, FiHome, FiCheckCircle } from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function AddDepartmentPage() {
    const { setLoading: setGlobalLoading } = useLoading();
    const [deptTypes, setDeptTypes] = useState([]);
    const [form, setForm] = useState({
        dept_type: "",
        depart_name: "",
        new_type: ""
    });
    const [isNewType, setIsNewType] = useState(false);

    useEffect(() => {
        fetch("/api/admin/departments/types")
            .then(res => res.json())
            .then(data => setDeptTypes(data))
            .catch(err => console.error("Error fetching types:", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const typeToSubmit = isNewType ? form.new_type : form.dept_type;

        if (!typeToSubmit || !form.depart_name) {
            Swal.fire("Required", "Department Type and Name are required", "warning");
            return;
        }

        setGlobalLoading(true);
        try {
            const res = await fetch("/api/admin/departments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    name: form.depart_name, 
                    type: typeToSubmit 
                })
            });

            const data = await res.json();

            if (res.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Provisioned!",
                    text: "Department added successfully",
                    confirmButtonColor: "#234E70",
                });
                setForm({ dept_type: "", depart_name: "", new_type: "" });
                setIsNewType(false);
                // Refresh types
                fetch("/api/admin/departments/types")
                    .then(res => res.json())
                    .then(data => setDeptTypes(data));
            } else {
                Swal.fire("Error", data.error || "Operation failed", "error");
            }
        } catch (e) {
            Swal.fire("Error", "Network synchronization failed", "error");
        } finally {
            setGlobalLoading(false);
        }
    };

    return (
        <div className="h-full bg-slate-50 flex flex-col p-4 md:p-8 overflow-hidden">
            <div className="max-w-4xl mx-auto w-full flex flex-col h-full space-y-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                                <FiPlusCircle size={20} />
                            </div>
                            <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">Add Department</h1>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Academic Entity Provisioning</p>
                    </div>
                    <Link href="/admin/departments/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                        <FiArrowLeft /> Back to Registry
                    </Link>
                </div>

                {/* Main Content Card */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[450px]">
                    
                    {/* Brand Area */}
                    <div className="md:w-2/5 bg-[#234E70] p-10 flex flex-col justify-center relative overflow-hidden text-white">
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="relative z-10 space-y-6">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-[#0097B2] backdrop-blur-md">
                                <FiHome size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black uppercase tracking-tight">Academic Units</h3>
                                <p className="text-xs text-white/60 font-medium leading-relaxed mt-3 uppercase tracking-wider">
                                    Define the structure of your institution by categorizing departments into master streams.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Area */}
                    <form onSubmit={handleSubmit} className="md:w-3/5 p-12 space-y-6 flex flex-col justify-center">
                        
                        {/* DEPT TYPE */}
                        <div className="space-y-3">
                            <label className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                <span>Department Type / Stream *</span>
                                <button 
                                    type="button" 
                                    onClick={() => setIsNewType(!isNewType)}
                                    className="text-[#0097B2] hover:underline normal-case tracking-normal"
                                >
                                    {isNewType ? "Pick from existing" : "Add new type"}
                                </button>
                            </label>
                            
                            {isNewType ? (
                                <input
                                    type="text"
                                    value={form.new_type}
                                    onChange={(e) => setForm({ ...form, new_type: e.target.value })}
                                    placeholder="e.g. Science, Commerce, Arts"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-[1.5rem] px-6 py-5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                    required
                                />
                            ) : (
                                <select
                                    value={form.dept_type}
                                    onChange={(e) => setForm({ ...form, dept_type: e.target.value })}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-[1.5rem] px-6 py-5 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                                    required
                                >
                                    <option value="">Select Stream...</option>
                                    {deptTypes.map((type, idx) => (
                                        <option key={idx} value={type}>{type}</option>
                                    ))}
                                </select>
                            )}
                        </div>

                        {/* DEPART NAME */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                <FiType /> Department Name *
                            </label>
                            <input
                                type="text"
                                value={form.depart_name}
                                onChange={(e) => setForm({ ...form, depart_name: e.target.value })}
                                placeholder="e.g. Marathi, Chemistry, Botany"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-[1.5rem] px-6 py-5 outline-none transition-all font-bold text-slate-700 shadow-sm"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#234E70] text-white rounded-[1.5rem] py-5 font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-[#234E70]/20 hover:bg-[#0097B2] transition-all flex items-center justify-center gap-4 group mt-4"
                        >
                            <FiCheckCircle size={20} /> Commit Department
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
