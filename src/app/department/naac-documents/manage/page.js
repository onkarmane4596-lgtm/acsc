"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiTrash2, FiSearch, FiFileText, FiArrowLeft, FiPlus, FiDownload } from "react-icons/fi";
import Link from "next/link";

export default function ManageNaacDocumentsPage() {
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
                            href="/department"
                            className="flex items-center text-sm font-medium text-gray-500 hover:text-[#234E70] transition-colors mb-2"
                        >
                            <FiArrowLeft className="mr-2" /> Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-extrabold text-[#234E70]">
                            Manage NAAC Documents
                        </h1>
                        <p className="mt-1 text-gray-500">
                            View and manage all uploaded supportive documents
                        </p>
                    </div>
                    <Link
                        href="/department/naac-documents/add"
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
                            placeholder="Search by Criteria, Metric, or keyword..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
                        <span className="bg-blue-50 text-[#234E70] px-4 py-2 rounded-xl">
                            Total: {documents.length}
                        </span>
                        <span className="bg-green-50 text-green-600 px-4 py-2 rounded-xl">
                            Filtered: {filteredDocuments.length}
                        </span>
                    </div>
                </div>

                {/* List */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="font-bold text-[#234E70]">Loading documents...</p>
                    </div>
                ) : filteredDocuments.length === 0 ? (
                    <div className="bg-white rounded-[2rem] p-20 text-center border-2 border-dashed border-gray-200">
                        <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-gray-300">
                            <FiFileText size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-700 mb-2">No documents found</h3>
                        <p className="text-gray-500 max-w-xs mx-auto mb-8">
                            {searchTerm ? "Try adjusting your search terms" : "Start by uploading your first NAAC supportive document"}
                        </p>
                        {searchTerm ? (
                            <button onClick={() => setSearchTerm("")} className="text-[#0097B2] font-black uppercase tracking-widest text-sm hover:underline">Clear Search</button>
                        ) : (
                            <Link href="/department/naac-documents/add" className="text-[#0097B2] font-black uppercase tracking-widest text-sm hover:underline">Upload Document</Link>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {filteredDocuments.map((doc) => (
                            <div
                                key={doc.id}
                                className="group bg-white rounded-[2rem] p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                            >
                                <div className="flex-grow min-w-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest bg-blue-50 text-[#234E70]">
                                            {doc.criteria}
                                        </span>
                                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-black bg-cyan-50 text-[#0097B2]">
                                            Metric: {doc.metric_no}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-black text-[#234E70] mb-2 truncate">
                                        {doc.subpoint}
                                    </h3>
                                    <p className="text-gray-500 font-medium line-clamp-2 text-sm leading-relaxed">
                                        {doc.metric_name}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
                                    <a
                                        href={doc.document_path}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-3 rounded-xl bg-gray-50 text-[#234E70] font-bold text-sm hover:bg-[#234E70] hover:text-white transition-all shadow-sm"
                                        title="Download/View Document"
                                    >
                                        <FiDownload className="mr-2" /> View
                                    </a>
                                    <button
                                        onClick={() => handleDelete(doc.id)}
                                        className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-3 rounded-xl bg-red-50 text-red-600 font-bold text-sm hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                        title="Delete Document"
                                    >
                                        <FiTrash2 className="mr-2" /> Delete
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
