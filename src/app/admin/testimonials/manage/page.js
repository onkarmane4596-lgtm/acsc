"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiPlus, FiTrash2, FiMessageSquare, FiEdit2, FiSearch, FiRefreshCw, FiUser } from "react-icons/fi";
import Swal from "sweetalert2";

export default function ManageTestimonials() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/testimonials");
            const data = await res.json();
            if (data.success) {
                setRecords(data.data);
            }
        } catch (error) {
            console.error("Error fetching records:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This testimonial will be permanently deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#6B7280",
            confirmButtonText: "Yes, delete it!"
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/testimonials/${id}`, {
                    method: "DELETE"
                });
                
                if (res.ok) {
                    Swal.fire("Deleted!", "The testimonial has been deleted.", "success");
                    fetchRecords(); // Refresh list
                } else {
                    Swal.fire("Error", "Failed to delete testimonial.", "error");
                }
            } catch (error) {
                Swal.fire("Error", "Something went wrong.", "error");
            }
        }
    };

    const filteredRecords = records.filter(record => {
        return record.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
               record.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
               record.message?.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-extrabold text-[#234E70] flex items-center gap-3">
                            <FiMessageSquare className="text-[#0097B2]" />
                            Manage Testimonials
                        </h1>
                        <p className="text-gray-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">What our community says</p>
                    </div>

                    <Link
                        href="/admin/testimonials/add"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <FiPlus size={18} /> Add New Testimonial
                    </Link>
                </div>

                {/* Search & Stats Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-nowrap">
                    <div className="md:col-span-2 relative group">
                        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0097B2] transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name, role or message..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] transition-all shadow-sm font-medium"
                        />
                    </div>

                    <div className="bg-white border border-gray-100 rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#E6F3FF] text-[#0097B2] rounded-xl flex items-center justify-center">
                                <FiMessageSquare size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total</p>
                                <p className="text-lg font-black text-[#234E70] leading-none">{filteredRecords.length}</p>
                            </div>
                        </div>
                        <button
                            onClick={fetchRecords}
                            className="p-2.5 text-gray-400 hover:text-[#0097B2] hover:bg-gray-50 rounded-xl transition-all"
                            title="Refresh Data"
                        >
                            <FiRefreshCw className={loading ? "animate-spin" : ""} size={20} />
                        </button>
                    </div>
                </div>

                {/* Grid Content */}
                {loading ? (
                    <div className="bg-white rounded-[2.5rem] p-24 text-center border border-gray-100 shadow-xl shadow-[#234E70]/5">
                        <div className="w-16 h-16 border-4 border-[#0097B2] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Testimonials...</p>
                    </div>
                ) : filteredRecords.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-24 text-center border border-gray-100 shadow-xl shadow-[#234E70]/5">
                        <div className="w-20 h-20 bg-gray-50 text-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <FiMessageSquare size={48} />
                        </div>
                        <p className="text-xl font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">No Testimonials Found</p>
                        <p className="text-gray-400 font-medium">Click "Add New Testimonial" to share feedback.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRecords.map((record) => (
                            <div key={record.id} className="bg-white rounded-[2rem] p-6 shadow-xl shadow-[#234E70]/5 border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group relative flex flex-col">
                                {/* Action Overlay */}
                                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10">
                                    <Link
                                        href={`/admin/testimonials/edit/${record.id}`}
                                        className="p-2.5 bg-white/90 backdrop-blur shadow-lg text-blue-500 rounded-xl hover:bg-blue-500 hover:text-white transition-all"
                                        title="Edit"
                                    >
                                        <FiEdit2 size={16} />
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(record.id)}
                                        className="p-2.5 bg-white/90 backdrop-blur shadow-lg text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all"
                                        title="Delete"
                                    >
                                        <FiTrash2 size={16} />
                                    </button>
                                </div>

                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                                        {record.image_url ? (
                                            <img src={record.image_url} alt={record.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-[#234E70]/20 bg-[#234E70]/5">
                                                <FiUser size={24} />
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-[#234E70] leading-tight text-lg">
                                            {record.name}
                                        </h3>
                                        <p className="text-[#0097B2] font-black text-[10px] uppercase tracking-widest mt-0.5">
                                            {record.designation}
                                        </p>
                                    </div>
                                </div>

                                <div className="relative mb-6 flex-1">
                                    <span className="absolute -top-3 -left-2 text-6xl text-gray-100 font-serif leading-none select-none">“</span>
                                    <p className="text-[#234E70] font-medium text-sm leading-relaxed relative z-0 italic line-clamp-4">
                                        {record.message}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                    <span>Added on</span>
                                    <span>{new Date(record.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
