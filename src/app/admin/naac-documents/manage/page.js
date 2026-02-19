"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiTrash2, FiSearch, FiFileText, FiArrowLeft, FiPlus, FiDownload } from "react-icons/fi";
import Link from "next/link";

export default function AdminManageNaacDocumentsPage() {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchDocuments = async () => {
        try {
            const res = await fetch("/api/admin/naac-documents/list");
            const result = await res.json();
            if (result.success) {
                setDocuments(result.data);
            } else {
                throw new Error(result.error || "Failed to fetch documents");
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to load documents. Please try again.",
                confirmButtonColor: "#234E70",
            });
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
            text: "This will permanently delete the document and the file.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
        });

        if (confirm.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/naac-documents/delete/${id}`, {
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
                    setDocuments(prev => prev.filter(doc => doc.id !== id));
                } else {
                    throw new Error(result.error || "Failed to delete");
                }
            } catch (error) {
                console.error("Delete Error:", error);
                Swal.fire({
                    icon: "error",
                    title: "Delete Failed",
                    text: error.message || "Something went wrong.",
                    confirmButtonColor: "#234E70",
                });
            }
        }
    };

    const filteredDocuments = documents.filter(doc =>
        doc.criteria.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.metric_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.metric_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.subpoint.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <Link
                            href="/admin/dashboard"
                            className="flex items-center text-sm font-medium text-gray-500 hover:text-[#234E70] transition-colors mb-2"
                        >
                            <FiArrowLeft className="mr-2" /> Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-extrabold text-[#234E70]">
                            Manage NAAC Documents
                        </h1>
                        <p className="mt-1 text-gray-500">
                            Admin Control: View and manage all NAAC supportive documents
                        </p>
                    </div>
                    <Link
                        href="/admin/naac-documents/add"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-bold rounded-2xl text-white bg-gradient-to-r from-[#234E70] to-[#0097B2] shadow-lg hover:shadow-xl transition-all"
                    >
                        <FiPlus className="mr-2" size={20} /> Add New Document
                    </Link>
                </div>

                {/* Search & Stats */}
                <div className="bg-white rounded-[2rem] shadow-xl shadow-[#234E70]/5 p-6 mb-8 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="relative w-full md:w-96">
                        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by Criteria, Metric..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium"
                        />
                    </div>
                    <div className="text-sm font-bold text-[#234E70]">
                        Showing {filteredDocuments.length} of {documents.length} documents
                    </div>
                </div>

                {/* List */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {filteredDocuments.map((doc) => (
                            <div
                                key={doc.id}
                                className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-lg border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-xl transition-all"
                            >
                                <div className="flex-grow min-w-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="px-3 py-1 rounded-lg text-xs font-black bg-blue-50 text-[#234E70]">
                                            {doc.criteria}
                                        </span>
                                        <span className="px-3 py-1 rounded-lg text-xs font-black bg-cyan-50 text-[#0097B2]">
                                            {doc.metric_no}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-black text-[#234E70] mb-2 truncate">
                                        {doc.subpoint}
                                    </h3>
                                    <p className="text-gray-500 font-medium line-clamp-2 text-sm">
                                        {doc.metric_name}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                    <a
                                        href={doc.document_path}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center justify-center p-3 rounded-xl bg-gray-50 text-[#234E70] hover:bg-[#234E70] hover:text-white transition-all shadow-sm"
                                        title="View Document"
                                    >
                                        <FiDownload size={18} />
                                    </a>
                                    <button
                                        onClick={() => handleDelete(doc.id)}
                                        className="inline-flex items-center justify-center p-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                        title="Delete"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
