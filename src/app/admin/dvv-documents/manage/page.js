"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
    FiTrash2,
    FiDownload,
    FiPlus,
    FiFileText,
    FiSearch,
    FiRefreshCw,
    FiFilter,
    FiList,
    FiEdit2
} from "react-icons/fi";
import Link from "next/link";

export default function ManageDvvDocumentsPage() {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCriteria, setFilterCriteria] = useState("");

    const fetchDocuments = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/dvv-documents/list");
            const result = await res.json();
            if (result.success) {
                setDocuments(result.data);
            }
        } catch (error) {
            console.error("Error fetching documents:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#234E70",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        });

        if (confirm.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/dvv-documents/delete/${id}`, {
                    method: "DELETE",
                });
                const result = await res.json();

                if (result.success) {
                    Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Document has been deleted.",
                        confirmButtonColor: "#234E70",
                    });
                    fetchDocuments();
                } else {
                    throw new Error(result.error);
                }
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Error!",
                    text: error.message || "Failed to delete document",
                    confirmButtonColor: "#234E70",
                });
            }
        }
    };

    const criteriaOptions = [
        "CRITERION 1: Curriculum Design",
        "CRITERION 2: Faculty Resources",
        "CRITERION 3: Infrastructure",
        "CRITERION 4: Financial Resources & Management",
        "CRITERION 5: Learning & Teaching",
        "CRITERION 6: Extended Curricular Engagements",
        "CRITERION 7: Governance and Administration",
        "CRITERION 8: Student Outcomes",
        "CRITERION 9: Research & Innovation Outcomes",
        "CRITERION 10: Sustainability Outcomes (Including Green Initiatives)"
    ];

    const filteredDocuments = documents.filter(doc => {
        const matchesSearch =
            doc.metric_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.metric_no?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterCriteria ? doc.criteria === filterCriteria : true;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-extrabold text-[#234E70] flex items-center gap-3">
                            <FiFileText className="text-[#0097B2]" />
                            DVV Documents
                        </h1>
                        <p className="text-gray-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Manage DVV Supporting Document Evidence</p>
                    </div>

                    <Link
                        href="/admin/dvv-documents/add"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <FiPlus size={18} /> Add New Document
                    </Link>
                </div>

                {/* Search & Stats Bar */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                    <div className="lg:col-span-2 relative group">
                        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0097B2] transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Search by metric name or number..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] transition-all shadow-sm font-medium"
                        />
                    </div>

                    <div className="relative">
                        <FiFilter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            value={filterCriteria}
                            onChange={(e) => setFilterCriteria(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-2xl pl-12 pr-6 py-4 outline-none focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] transition-all shadow-sm font-medium appearance-none"
                        >
                            <option value="">All Criteria</option>
                            {criteriaOptions.map((c, i) => (
                                <option key={i} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#E6F3FF] text-[#0097B2] rounded-xl flex items-center justify-center">
                                <FiList size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total</p>
                                <p className="text-lg font-black text-[#234E70] leading-none">{filteredDocuments.length}</p>
                            </div>
                        </div>
                        <button
                            onClick={fetchDocuments}
                            className="p-2.5 text-gray-400 hover:text-[#0097B2] hover:bg-gray-50 rounded-xl transition-all"
                            title="Refresh Data"
                        >
                            <FiRefreshCw className={loading ? "animate-spin" : ""} size={20} />
                        </button>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-[#234E70]/5 overflow-hidden">
                    {loading ? (
                        <div className="p-24 text-center">
                            <div className="w-16 h-16 border-4 border-[#0097B2] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Documents...</p>
                        </div>
                    ) : filteredDocuments.length === 0 ? (
                        <div className="p-24 text-center">
                            <div className="w-20 h-20 bg-gray-50 text-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <FiFileText size={48} />
                            </div>
                            <p className="text-xl font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">No Documents Found</p>
                            <p className="text-gray-400 font-medium">Click "Add New Document" to upload DVV evidence.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#234E70]/5">
                                        <th className="p-6 font-black text-[10px] uppercase tracking-[0.25em] text-[#234E70] w-20 text-center">#</th>
                                        <th className="p-6 font-black text-[10px] uppercase tracking-[0.25em] text-[#234E70]">Metric No & Criteria</th>
                                        <th className="p-6 font-black text-[10px] uppercase tracking-[0.25em] text-[#234E70]">Metric Name & Key Indicator</th>
                                        <th className="p-6 font-black text-[10px] uppercase tracking-[0.25em] text-[#234E70] text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {filteredDocuments.map((doc, idx) => (
                                        <tr key={doc.id} className="group hover:bg-slate-50 transition-all duration-300">
                                            <td className="p-6 text-center text-xs font-black text-gray-300">{idx + 1}</td>
                                            <td className="p-6">
                                                <div className="mb-1">
                                                    <span className="inline-flex items-center px-2.5 py-1 bg-[#234E70]/10 text-[#234E70] rounded-lg text-[10px] font-black uppercase tracking-wider">
                                                        {doc.metric_no}
                                                    </span>
                                                </div>
                                                <p className="font-bold text-[#234E70] text-sm group-hover:text-[#0097B2] transition-colors line-clamp-2">
                                                    {doc.criteria}
                                                </p>
                                            </td>
                                            <td className="p-6">
                                                <p className="text-xs font-bold text-gray-500 mb-1">
                                                    {doc.metric_name}
                                                </p>
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                                    Subpoint: {doc.subpoint}
                                                </span>
                                            </td>
                                            <td className="p-6">
                                                <div className="flex items-center justify-center gap-3">
                                                    <Link
                                                        href={`/admin/dvv-documents/edit/${doc.id}`}
                                                        className="p-3 bg-white text-blue-500 border border-gray-100 rounded-xl hover:bg-blue-500 hover:text-white hover:border-blue-500 hover:shadow-lg transition-all active:scale-95"
                                                        title="Edit Document"
                                                    >
                                                        <FiEdit2 size={18} />
                                                    </Link>
                                                    <a
                                                        href={doc.document_path}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-3 bg-white text-[#234E70] border border-gray-100 rounded-xl hover:bg-[#234E70] hover:text-white hover:border-[#234E70] hover:shadow-lg transition-all active:scale-95"
                                                        title="Download Document"
                                                    >
                                                        <FiDownload size={18} />
                                                    </a>
                                                    <button
                                                        onClick={() => handleDelete(doc.id)}
                                                        className="p-3 bg-white text-rose-500 border border-gray-100 rounded-xl hover:bg-rose-500 hover:text-white hover:border-rose-500 hover:shadow-lg transition-all active:scale-95"
                                                        title="Delete Record"
                                                    >
                                                        <FiTrash2 size={18} />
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
