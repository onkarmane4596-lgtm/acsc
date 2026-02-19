"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { FiUsers, FiFilter, FiPlus, FiTrash2, FiEdit, FiSearch, FiMail, FiPhone, FiBarChart } from "react-icons/fi";

export default function ManageFacultyPage() {
    const [departments, setDepartments] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [departmentId, setDepartmentId] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    /* ---------- LOAD DEPARTMENTS ---------- */
    useEffect(() => {
        fetch("/api/admin/departments/list")
            .then(res => res.json())
            .then(setDepartments);
    }, []);

    /* ---------- LOAD FACULTY ---------- */
    const loadFaculty = () => {
        setLoading(true);
        const qs = new URLSearchParams();
        if (departmentId) qs.append("department_id", departmentId);

        fetch(`/api/admin/faculty/filter?${qs}`)
            .then(res => res.json())
            .then(data => {
                setFaculty(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => {
        loadFaculty();
    }, [departmentId]);

    /* ---------- DELETE ---------- */
    const deleteFaculty = async (id) => {
        const ok = await Swal.fire({
            title: "Are you sure?",
            text: "Faculty profile and images will be permanently deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            confirmButtonText: "Yes, delete it!"
        });

        if (!ok.isConfirmed) return;

        try {
            const res = await fetch(`/api/admin/faculty/delete?id=${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Deleted!",
                    timer: 1200,
                    showConfirmButton: false,
                });
                loadFaculty();
            }
        } catch (e) {
            Swal.fire("Error", "Delete failed", "error");
        }
    };

    const filteredFaculty = faculty.filter(f => 
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (f.designation || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col p-4 md:p-8">
            <div className="max-w-7xl mx-auto w-full space-y-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200 text-[#0097B2]">
                            <FiUsers size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-[#234E70] uppercase tracking-tight">Manage Faculty</h1>
                            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Global Staff Directory</p>
                        </div>
                    </div>
                    <Link
                        href="/admin/faculty/add"
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all"
                    >
                        <FiPlus size={16} /> Add Faculty
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by name or designation..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl outline-none font-bold text-slate-700 shadow-sm transition-all"
                        />
                    </div>
                    <div className="w-full lg:w-72 relative">
                        <FiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <select
                            value={departmentId}
                            onChange={(e) => setDepartmentId(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl outline-none font-bold text-slate-600 shadow-sm transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Departments</option>
                            {departments.map(d => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {loading ? (
                        <div className="col-span-full py-20 text-center space-y-3">
                            <div className="inline-block animate-spin text-[#0097B2]"><FiBarChart size={40} /></div>
                            <p className="font-black text-[10px] text-slate-400 uppercase tracking-widest">Fetching Staff Data...</p>
                        </div>
                    ) : filteredFaculty.length > 0 ? (
                        filteredFaculty.map(f => (
                            <div key={f.id} className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
                                {/* Image */}
                                <div className="aspect-[4/5] relative overflow-hidden bg-slate-100">
                                    <img 
                                        src={f.image_path || "https://ui-avatars.com/api/?name=" + encodeURIComponent(f.name) + "&background=F0F4F8&color=234E70&bold=true"} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        alt={f.name}
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
                                        <p className="text-[9px] font-black text-[#234E70] uppercase">Order: {f.display_order}</p>
                                    </div>
                                </div>
                                
                                {/* Info */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="mb-4">
                                        <h3 className="text-lg font-black text-slate-800 leading-tight truncate" title={f.name}>{f.name}</h3>
                                        <p className="text-[10px] font-black text-[#0097B2] uppercase tracking-wider">{f.designation}</p>
                                    </div>
                                    
                                    <div className="space-y-2 mb-6">
                                        <p className="text-xs font-bold text-slate-500 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                                            {f.department}
                                        </p>
                                        <p className="text-[11px] text-slate-400 italic font-medium leading-relaxed line-clamp-2">
                                            {f.qualification || "No qualification mentioned"}
                                        </p>
                                    </div>

                                    <div className="mt-auto grid grid-cols-2 gap-3 pt-6 border-t border-slate-100">
                                        <Link 
                                            href={`/admin/faculty/edit/${f.id}`}
                                            className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all shadow-sm"
                                        >
                                            <FiEdit /> Edit
                                        </Link>
                                        <button 
                                            onClick={() => deleteFaculty(f.id)}
                                            className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 text-rose-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                                        >
                                            <FiTrash2 /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border border-slate-100">
                            <FiUsers className="mx-auto text-slate-200 mb-4" size={48} />
                            <p className="font-black text-[10px] text-slate-400 uppercase tracking-widest">No faculty found for this selection</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
