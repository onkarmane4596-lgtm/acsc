
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiPlus, FiTrash2, FiFileText, FiAward, FiEdit2 } from "react-icons/fi";
import Swal from "sweetalert2";

export default function ManageAriiaReports() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState("");

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            const res = await fetch("/api/admin/ariia-report");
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
            text: "This record will be permanently deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#6B7280",
            confirmButtonText: "Yes, delete it!"
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/ariia-report/${id}`, {
                    method: "DELETE"
                });
                
                if (res.ok) {
                    Swal.fire("Deleted!", "The record has been deleted.", "success");
                    fetchRecords(); // Refresh list
                } else {
                    Swal.fire("Error", "Failed to delete record.", "error");
                }
            } catch (error) {
                Swal.fire("Error", "Something went wrong.", "error");
            }
        }
    };

    if (loading) return (
        <div className="p-8 text-center text-gray-500">Loading ARIIA records...</div>
    );


    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 15 }, (_, i) => {
        const year = currentYear - i;
        return `${year}-${String(year + 1).slice(-2)}`;
    });

    const filteredRecords = records.filter(record => {
        const matchesSearch = record.ranking?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              record.academic_year.includes(searchTerm);
        const matchesYear = yearFilter ? record.academic_year === yearFilter : true;
        return matchesSearch && matchesYear;
    });

    return (
        <div className="p-8 h-full bg-[#F8FAFC]">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-black text-[#234E70] flex items-center gap-3">
                        <FiAward className="text-[#0097B2]" />
                        ARIIA Reports
                    </h1>
                    <p className="text-sm text-gray-500 font-medium mt-1">Manage institutional ranking reports</p>
                </div>
                <Link 
                    href="/admin/ariia-report/add" 
                    className="
                        group flex items-center gap-2 bg-[#234E70] text-white px-6 py-3 rounded-xl 
                        font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#234E70]/20
                        hover:bg-[#1a3b55] hover:scale-105 transition-all
                    "
                >
                    <FiPlus className="group-hover:rotate-90 transition-transform duration-300" />
                    Add New Record
                </Link>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <input 
                    type="text" 
                    placeholder="Search by ranking or year..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0097B2] outline-none text-sm font-medium transition-all"
                />
                <select 
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    className="w-full sm:w-48 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0097B2] outline-none text-sm font-medium transition-all appearance-none"
                >
                    <option value="">All Years</option>
                    {years.map(year => (
                        <option key={year} value={year}>{year}</option>
                    ))}
                </select>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredRecords.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center p-12 bg-white rounded-[2rem] border border-dashed border-gray-300 text-gray-400">
                        <FiFileText size={48} className="mb-4 opacity-50" />
                        <p className="text-lg font-bold">No Records Found</p>
                        <p className="text-sm">Try adjusting your search criteria.</p>
                    </div>
                ) : (
                    filteredRecords.map((record) => (
                        <div key={record.id} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                            <div className="flex justify-between items-start mb-4">
                                <span className="bg-[#E0F2F1] text-[#00695C] text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                                    {record.academic_year}
                                </span>
                                <div className="flex gap-1 -mr-2 -mt-2">
                                    <Link
                                        href={`/admin/ariia-report/edit/${record.id}`}
                                        className="text-gray-300 hover:text-blue-500 transition-colors p-2 rounded-full hover:bg-blue-50"
                                        title="Edit Record"
                                    >
                                        <FiEdit2 size={18} />
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(record.id)}
                                        className="text-gray-300 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                                        title="Delete Record"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-[#234E70] mb-2 line-clamp-2">
                                    ARIIA Report {record.academic_year}
                                </h3>
                                {record.ranking && (
                                    <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                                        <FiAward className="text-[#0097B2]" />
                                        {record.ranking}
                                    </p>
                                )}
                            </div>

                            <a 
                                href={record.report_url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="
                                    flex items-center justify-center w-full py-3 rounded-xl
                                    bg-gray-50 text-[#234E70] font-bold text-sm
                                    group-hover:bg-[#234E70] group-hover:text-white
                                    transition-all duration-300
                                "
                            >
                                <FiFileText className="mr-2" /> View PDF
                            </a>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
