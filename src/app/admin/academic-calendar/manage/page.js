"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
    FiTrash2,
    FiDownload,
    FiPlus,
    FiCalendar,
    FiSearch,
    FiRefreshCw,
    FiList,
    FiEdit2
} from "react-icons/fi";
import Link from "next/link";

export default function ManageAcademicCalendarPage() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/academic-calendar");
            const result = await res.json();
            if (result.success) {
                setRecords(result.data || []);
            }
        } catch (error) {
            console.error("Error fetching records:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete the calendar document!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#234E70",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        });

        if (confirm.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/academic-calendar/${id}`, {
                    method: "DELETE",
                });
                const result = await res.json();

                if (result.success) {
                    Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Record has been deleted.",
                        confirmButtonColor: "#234E70",
                    });
                    fetchRecords();
                } else {
                    throw new Error(result.error);
                }
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Error!",
                    text: error.message || "Failed to delete record",
                    confirmButtonColor: "#234E70",
                });
            }
        }
    };

    const filteredRecords = records.filter(record =>
        record.academic_year.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="h-full bg-[#F8FAFC] p-4 flex flex-col">
            <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col min-h-0">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 flex-shrink-0">
                    <div>
                        <h1 className="text-2xl font-black text-[#234E70] flex items-center gap-2 uppercase tracking-tight">
                            <FiCalendar className="text-[#0097B2]" />
                            Academic Calendar
                        </h1>
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-[0.2em]">Manage Institutional Planning</p>
                    </div>

                    <Link
                        href="/admin/academic-calendar/add"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-cyan-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <FiPlus size={16} /> Add New Calendar
                    </Link>
                </div>

                {/* Search & Stats Bar */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4 flex-shrink-0">
                    <div className="relative group">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0097B2] transition-colors" size={16} />
                        <input
                            type="text"
                            placeholder="Search calendar..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-[#0097B2]/10 focus:border-[#0097B2] transition-all shadow-sm font-medium text-sm"
                        />
                    </div>

                    <div className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#E6F3FF] text-[#0097B2] rounded-lg flex items-center justify-center">
                                <FiList size={16} />
                            </div>
                            <div>
                                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total Entries</p>
                                <p className="text-sm font-black text-[#234E70] leading-none">{filteredRecords.length}</p>
                            </div>
                        </div>
                        <button
                            onClick={fetchRecords}
                            className="p-1.5 text-gray-400 hover:text-[#0097B2] hover:bg-gray-50 rounded-lg transition-all"
                            title="Refresh Data"
                        >
                            <FiRefreshCw className={loading ? "animate-spin" : ""} size={16} />
                        </button>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-[1.5rem] border border-gray-100 shadow-xl shadow-[#234E70]/5 flex-1 flex flex-col min-h-0 overflow-hidden">
                    {loading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-10">
                            <div className="w-10 h-10 border-3 border-[#0097B2] border-t-transparent rounded-full animate-spin mb-3"></div>
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Loading Calendar...</p>
                        </div>
                    ) : filteredRecords.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-10">
                            <div className="w-16 h-16 bg-gray-50 text-gray-200 rounded-2xl flex items-center justify-center mb-4">
                                <FiCalendar size={32} />
                            </div>
                            <p className="text-lg font-bold text-gray-400 uppercase tracking-widest mb-1 text-center">No Records Found</p>
                            <p className="text-gray-400 font-medium text-xs text-center">Click "Add New Calendar" to upload data.</p>
                        </div>
                    ) : (
                        <div className="flex-1 overflow-auto custom-scrollbar">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead className="sticky top-0 z-10 bg-white">
                                    <tr className="bg-[#234E70]/5">
                                        <th className="p-4 font-black text-[9px] uppercase tracking-[0.2em] text-[#234E70] w-16 text-center">#</th>
                                        <th className="p-4 font-black text-[9px] uppercase tracking-[0.2em] text-[#234E70]">Academic Year</th>
                                        <th className="p-4 font-black text-[9px] uppercase tracking-[0.2em] text-[#234E70]">Title</th>
                                        <th className="p-4 font-black text-[9px] uppercase tracking-[0.2em] text-[#234E70] text-center w-40">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {filteredRecords.map((record, idx) => (
                                        <tr key={record.id} className="group hover:bg-slate-50 transition-all duration-300">
                                            <td className="p-4 text-center text-[10px] font-black text-gray-300">{idx + 1}</td>
                                            <td className="p-4">
                                                <span className="inline-flex items-center px-3 py-1 bg-[#234E70]/10 text-[#234E70] rounded-lg text-xs font-black uppercase tracking-wider">
                                                    {record.academic_year}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <p className="font-bold text-[#234E70] text-xs group-hover:text-[#0097B2] transition-colors">
                                                    {record.title}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Link
                                                        href={`/admin/academic-calendar/edit/${record.id}`}
                                                        className="p-2 bg-white text-blue-500 border border-gray-100 rounded-lg hover:bg-blue-500 hover:text-white hover:border-blue-500 shadow-sm transition-all active:scale-95"
                                                        title="Edit Calendar"
                                                    >
                                                        <FiEdit2 size={14} />
                                                    </Link>
                                                    <a
                                                        href={record.pdf_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 bg-white text-[#234E70] border border-gray-100 rounded-lg hover:bg-[#234E70] hover:text-white hover:border-[#234E70] shadow-sm transition-all active:scale-95"
                                                        title="Download Document"
                                                    >
                                                        <FiDownload size={14} />
                                                    </a>
                                                    <button
                                                        onClick={() => handleDelete(record.id)}
                                                        className="p-2 bg-white text-rose-500 border border-gray-100 rounded-lg hover:bg-rose-500 hover:text-white hover:border-rose-500 shadow-sm transition-all active:scale-95"
                                                        title="Delete Record"
                                                    >
                                                        <FiTrash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
