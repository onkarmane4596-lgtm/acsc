"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiPlus, FiTrash2, FiFileText, FiAward, FiEdit2, FiSearch, FiFilter, FiRefreshCw } from "react-icons/fi";
import Swal from "sweetalert2";

export default function ManageNaacCertificates() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [cycleFilter, setCycleFilter] = useState("");

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            // Using the singular API as updated in add page
            const res = await fetch("/api/admin/naac-certificate");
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
            text: "This certificate will be permanently deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#6B7280",
            confirmButtonText: "Yes, delete it!"
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/naac-certificate/${id}`, {
                    method: "DELETE"
                });

                if (res.ok) {
                    Swal.fire("Deleted!", "The certificate has been deleted.", "success");
                    fetchRecords(); // Refresh list
                } else {
                    Swal.fire("Error", "Failed to delete certificate.", "error");
                }
            } catch (error) {
                Swal.fire("Error", "Something went wrong.", "error");
            }
        }
    };

    const uniqueCycles = [...new Set(records.map(r => r.cycle_name))].sort();

    const filteredRecords = records.filter(record => {
        const matchesSearch = record.cycle_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            record.cgpa_points?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCycle = cycleFilter ? record.cycle_name === cycleFilter : true;
        return matchesSearch && matchesCycle;
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-extrabold text-[#234E70] flex items-center gap-3">
                            <FiAward className="text-[#0097B2]" />
                            NAAC Certificates
                        </h1>
                        <p className="text-gray-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Manage Official Accreditation Documents</p>
                    </div>

                    <Link
                        href="/admin/naac-certificates/add"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <FiPlus size={18} /> Add New Certificate
                    </Link>
                </div>

                {/* Search & Stats Bar */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                    <div className="lg:col-span-2 relative group">
                        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0097B2] transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Search by cycle or CGPA..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] transition-all shadow-sm font-medium"
                        />
                    </div>

                    <div className="relative">
                        <FiFilter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            value={cycleFilter}
                            onChange={(e) => setCycleFilter(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-2xl pl-12 pr-6 py-4 outline-none focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] transition-all shadow-sm font-medium appearance-none text-sm"
                        >
                            <option value="">All Cycles</option>
                            {uniqueCycles.map(cycle => (
                                <option key={cycle} value={cycle}>{cycle}</option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#E6F3FF] text-[#0097B2] rounded-xl flex items-center justify-center">
                                <FiAward size={20} />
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
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Certificates...</p>
                    </div>
                ) : filteredRecords.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-24 text-center border border-gray-100 shadow-xl shadow-[#234E70]/5">
                        <div className="w-20 h-20 bg-gray-50 text-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <FiAward size={48} />
                        </div>
                        <p className="text-xl font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">No Certificates Found</p>
                        <p className="text-gray-400 font-medium">Click "Add New Certificate" to upload document.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredRecords.map((record) => (
                            <div key={record.id} className="bg-white rounded-[2rem] p-6 shadow-xl shadow-[#234E70]/5 border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                                {/* Action Overlay */}
                                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    <Link
                                        href={`/admin/naac-certificates/edit/${record.id}`}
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

                                <div className="mb-4 flex items-center justify-between">
                                    <span className="inline-flex items-center px-3 py-1 bg-[#234E70]/5 text-[#234E70] rounded-lg text-[10px] font-black uppercase tracking-wider">
                                        {record.cycle_name}
                                    </span>
                                    <span className="text-[#0097B2] font-black text-[10px] uppercase tracking-widest">
                                        CGPA: {record.cgpa_points}
                                    </span>
                                </div>

                                <div className="mb-8 min-h-[56px]">
                                    <h3 className="text-lg font-extrabold text-[#234E70] leading-tight line-clamp-2 group-hover:text-[#0097B2] transition-colors">
                                        {record.cycle_name} - Accreditation Status
                                    </h3>
                                </div>

                                <a
                                    href={record.file_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        flex items-center justify-center w-full py-4 rounded-xl
                                        bg-gray-50 text-[#234E70] font-black text-xs uppercase tracking-[0.15em]
                                        group-hover:bg-gradient-to-r group-hover:from-[#234E70] group-hover:to-[#0097B2] group-hover:text-white
                                        group-hover:shadow-lg group-hover:shadow-cyan-500/20
                                        transition-all duration-300
                                    "
                                >
                                    <FiFileText className="mr-2" size={16} /> View Certificate
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
