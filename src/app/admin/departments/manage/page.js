
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { 
    FiEdit, 
    FiTrash2, 
    FiPlusCircle,
    FiSearch,
    FiLayers,
    FiX,
    FiCheckCircle,
    FiAlertCircle,
    FiUser,
    FiKey,
    FiType,
    FiActivity
} from "react-icons/fi";
import { useLoading } from "@/context/LoadingContext";

export default function ManageDepartmentsPage() {
    const { setLoading: setGlobalLoading } = useLoading();
    const [departments, setDepartments] = useState([]);
    const [deptTypes, setDeptTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    
    // Modals
    const [showEditModal, setShowEditModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    
    const [form, setForm] = useState({
        dept_id: "",
        depart_name: "",
        dept_type: "",
        user_name: "",
        password: "",
    });

    const fetchDepartments = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/departments/manage");
            const data = await res.json();
            setDepartments(data);
        } catch (error) {
            console.error("Failed to fetch departments:", error);
            Swal.fire("Error", "Registry sync failed", "error");
        } finally {
            setLoading(false);
        }
    };

    const fetchDeptTypes = async () => {
        try {
            const res = await fetch("/api/admin/departments/types");
            const data = await res.json();
            setDeptTypes(data);
        } catch (error) {
            console.error("Error fetching types:", error);
        }
    };

    useEffect(() => {
        fetchDepartments();
        fetchDeptTypes();
    }, []);

    const handleEdit = (dept) => {
        setForm({
            dept_id: dept.dept_id,
            depart_name: dept.depart_name,
            dept_type: dept.dept_type || "",
            user_name: dept.user_name || "",
            password: "",
        });
        setShowEditModal(true);
    };

    const handleCreateLogin = (dept) => {
        setForm({
            dept_id: dept.dept_id,
            depart_name: dept.depart_name,
            dept_type: dept.dept_type || "",
            user_name: "",
            password: "",
        });
        setShowLoginModal(true);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setGlobalLoading(true);
        try {
            const res = await fetch("/api/admin/departments/update", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Record finalized in registry",
                    confirmButtonColor: "#2563eb",
                });
                setShowEditModal(false);
                setShowLoginModal(false);
                fetchDepartments();
            } else {
                const data = await res.json();
                Swal.fire("Failed", data.error || "Update rejected", "error");
            }
        } catch (error) {
            Swal.fire("Error", "Network sync error", "error");
        } finally {
            setGlobalLoading(false);
        }
    };

    const handleDelete = async (dept) => {
        const result = await Swal.fire({
            title: "Dissolve Unit?",
            html: `Are you sure you want to remove <strong>${dept.depart_name}</strong>?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "YES, REMOVE",
            cancelButtonText: "CANCEL",
        });

        if (result.isConfirmed) {
            setGlobalLoading(true);
            try {
                const res = await fetch("/api/admin/departments/delete", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ dept_id: dept.dept_id }),
                });

                if (res.ok) {
                    Swal.fire("Expunged!", "Department removed from system", "success");
                    fetchDepartments();
                } else {
                    Swal.fire("Error", "Delete operation failed", "error");
                }
            } catch (error) {
                Swal.fire("Error", "Connection failure", "error");
            } finally {
                setGlobalLoading(false);
            }
        }
    };

    const filteredDepartments = departments.filter((dept) =>
        dept.depart_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (dept.dept_type || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (dept.user_name || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col p-4 md:p-8">
            <div className="max-w-7xl mx-auto w-full flex flex-col space-y-6">
                
                {/* Header Area */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200 text-[#0097B2]">
                            <FiLayers size={24} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-[#234E70] tracking-tight uppercase leading-none">Manage Registry</h1>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Institutional Hierarchy Control</p>
                        </div>
                    </div>
                    <Link
                        href="/admin/departments/add"
                        className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all"
                    >
                        <FiPlusCircle size={18} /> New Entry
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="bg-white p-2 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 flex items-center">
                    <div className="flex-1 relative group">
                        <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#0097B2] transition-colors" />
                        <input
                            type="text"
                            placeholder="Universal search by name, stream, or username..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-6 py-5 bg-transparent outline-none font-bold text-slate-700 text-sm placeholder-slate-300"
                        />
                    </div>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden flex flex-col">
                    <div className="overflow-x-auto admin-scrollbar">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50/80 border-b border-slate-100">
                                <tr>
                                    <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Department Name</th>
                                    <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Stream Type</th>
                                    <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Auth User</th>
                                    <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-center">Status</th>
                                    <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="py-24 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="w-12 h-12 border-4 border-slate-100 border-t-[#0097B2] rounded-full animate-spin"></div>
                                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest animate-pulse">Scanning Registry...</span>
                                            </div>
                                        </td>
                                    </tr>
                                ) : filteredDepartments.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="py-24 text-center">
                                            <div className="flex flex-col items-center opacity-40">
                                               <FiAlertCircle size={40} className="text-slate-300 mb-4" />
                                               <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">No matching records</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : filteredDepartments.map((dept) => (
                                    <tr key={dept.dept_id} className="group hover:bg-slate-50/50 transition-all">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#0097B2]/10 group-hover:text-[#0097B2] transition-colors">
                                                    <FiType size={18} />
                                                </div>
                                                <p className="text-sm font-black text-[#234E70] uppercase leading-tight">{dept.depart_name}</p>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-[9px] font-black uppercase tracking-widest">
                                                {dept.dept_type || "No Stream"}
                                            </span>
                                        </td>
                                        <td className="px-10 py-6">
                                            {dept.user_name ? (
                                                <div className="flex items-center gap-2">
                                                    <FiUser size={12} className="text-[#0097B2]" />
                                                    <span className="text-xs font-bold text-slate-600">{dept.user_name}</span>
                                                </div>
                                            ) : (
                                                <span className="text-[9px] font-black text-slate-300 uppercase italic">not created</span>
                                            )}
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className="flex justify-center">
                                                {dept.user_name ? (
                                                    <div className="flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-600 rounded-full border border-green-100">
                                                        <FiCheckCircle size={10} strokeWidth={3} />
                                                        <span className="text-[9px] font-black uppercase">Active</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-2 px-4 py-1.5 bg-rose-50 text-rose-400 rounded-full border border-rose-100 animate-pulse">
                                                        <FiActivity size={10} strokeWidth={3} />
                                                        <span className="text-[9px] font-black uppercase">Pending</span>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3">
                                                {!dept.user_name && (
                                                    <button 
                                                        onClick={() => handleCreateLogin(dept)}
                                                        className="px-5 py-2.5 bg-[#0097B2] text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-[#234E70] transition-colors shadow-lg shadow-cyan-100 whitespace-nowrap"
                                                    >
                                                        Create Login
                                                    </button>
                                                )}
                                                
                                                <button 
                                                    onClick={() => handleEdit(dept)}
                                                    className="p-3 bg-white text-slate-400 border border-slate-200 rounded-2xl hover:text-blue-500 hover:border-blue-200 transition-all hover:shadow-xl shrink-0"
                                                >
                                                    <FiEdit size={16} />
                                                </button>
                                                
                                                <button 
                                                    onClick={() => handleDelete(dept)}
                                                    className="p-3 bg-white text-slate-400 border border-slate-200 rounded-2xl hover:text-rose-500 hover:border-rose-200 transition-all hover:shadow-xl shrink-0"
                                                >
                                                    <FiTrash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-[#234E70]/40 backdrop-blur-md flex items-center justify-center p-6 z-50 animate-in fade-in transition-all">
                    <div className="bg-white rounded-[3rem] shadow-3xl w-full max-w-lg border border-slate-100 overflow-hidden transform animate-in slide-in-from-bottom-5">
                        <div className="p-10 space-y-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-3xl font-black text-[#234E70] uppercase tracking-tight leading-tight">Modify Registry</h2>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Refining institutional unit parameters</p>
                                </div>
                                <button onClick={() => setShowEditModal(false)} className="p-3 bg-slate-100 text-slate-400 rounded-full hover:rotate-90 transition-all group">
                                    <FiX size={20} className="group-hover:text-rose-500" />
                                </button>
                            </div>

                            <form onSubmit={handleUpdate} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Stream Type</label>
                                        <select
                                            value={form.dept_type}
                                            onChange={(e) => setForm({ ...form, dept_type: e.target.value })}
                                            className="w-full p-5 bg-slate-50 rounded-[1.5rem] border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 outline-none transition-all font-bold text-slate-700 appearance-none cursor-pointer"
                                            required
                                        >
                                            <option value="">Select Stream...</option>
                                            {deptTypes.map((type, idx) => (
                                                <option key={idx} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Dept Name</label>
                                        <input
                                            type="text"
                                            value={form.depart_name}
                                            onChange={(e) => setForm({ ...form, depart_name: e.target.value })}
                                            className="w-full p-5 bg-slate-50 rounded-[1.5rem] border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 outline-none transition-all font-bold text-slate-700"
                                            placeholder="e.g. Botany"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Login Identifier</label>
                                    <input
                                        type="text"
                                        value={form.user_name}
                                        onChange={(e) => setForm({ ...form, user_name: e.target.value })}
                                        className="w-full p-5 bg-slate-50 rounded-[1.5rem] border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 outline-none transition-all font-bold text-slate-700 font-mono"
                                        placeholder="No login provisioned"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Update Credentials</label>
                                    <input
                                        type="password"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        className="w-full p-5 bg-slate-50 rounded-[1.5rem] border-2 border-transparent focus:bg-white focus:border-amber-400/30 outline-none transition-all font-bold text-slate-700"
                                        placeholder="Enter new password to reset"
                                    />
                                </div>
                                <button type="submit" className="w-full py-5 bg-[#234E70] text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:bg-[#0097B2] transition-colors mt-4">
                                    Finalize Records
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Login Provision Modal */}
            {showLoginModal && (
                <div className="fixed inset-0 bg-[#0097B2]/20 backdrop-blur-md flex items-center justify-center p-6 z-[60] animate-in zoom-in-95 transition-all">
                    <div className="bg-white rounded-[3rem] shadow-3xl w-full max-w-md border border-slate-100 overflow-hidden transform relative">
                        {/* Close button */}
                        <button 
                            onClick={() => setShowLoginModal(false)} 
                            className="absolute top-8 right-8 p-3 bg-slate-100 text-slate-400 rounded-full hover:rotate-90 transition-all group z-10"
                        >
                            <FiX size={20} className="group-hover:text-rose-500" />
                        </button>

                        <div className="p-10 space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-black text-[#234E70] uppercase tracking-tight leading-tight">Provision Access</h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Initializing secure gateway for <strong>{form.depart_name}</strong></p>
                            </div>

                            <form onSubmit={handleUpdate} className="space-y-6">
                                <div className="space-y-2 text-left">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Assign System Identifier</label>
                                    <input
                                        type="email"
                                        value={form.user_name}
                                        onChange={(e) => setForm({ ...form, user_name: e.target.value })}
                                        className="w-full p-5 bg-slate-50 rounded-3xl border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 outline-none font-bold text-slate-700"
                                        placeholder="system@nagthane.ac.in"
                                        required
                                    />
                                </div>
                                <div className="space-y-2 text-left">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Set Initial Password</label>
                                    <input
                                        type="password"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        className="w-full p-5 bg-slate-50 rounded-3xl border-2 border-transparent focus:bg-white focus:border-amber-400/30 outline-none font-bold text-slate-700"
                                        placeholder="Enter secure password"
                                        required
                                    />
                                </div>
                                <button type="submit" className="w-full py-5 bg-[#0097B2] text-white rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-xl hover:bg-[#234E70] transition-colors mt-2">
                                    Enable Login
                                </button>
                                <div className="text-center">
                                    <button type="button" onClick={() => setShowLoginModal(false)} className="text-[10px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors">Abort Procedure</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
