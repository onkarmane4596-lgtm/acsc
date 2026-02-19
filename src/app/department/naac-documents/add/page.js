"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiFile, FiCheck, FiX, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

export default function AddNaacDocumentPage() {
    const [formData, setFormData] = useState({
        criteria: "",
        subpoint: "",
        metric_no: "",
        metric_name: "",
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                Swal.fire({
                    icon: "error",
                    title: "Invalid File Type",
                    text: "Please upload only PDF documents.",
                    confirmButtonColor: "#234E70",
                });
                e.target.value = "";
                return;
            }
            setSelectedFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedFile) {
            Swal.fire({
                icon: "warning",
                title: "File Required",
                text: "Please select a PDF document to upload.",
                confirmButtonColor: "#234E70",
            });
            return;
        }

        const deptData = localStorage.getItem("department");
        if (!deptData) {
            Swal.fire({
                icon: "error",
                title: "Login Required",
                text: "Session expired. Please log in again.",
                confirmButtonColor: "#234E70",
            });
            return;
        }

        setUploading(true);

        try {
            const data = new FormData();
            data.append("file", selectedFile);
            data.append("criteria", formData.criteria);
            data.append("subpoint", formData.subpoint);
            data.append("metric_no", formData.metric_no);
            data.append("metric_name", formData.metric_name);

            const res = await fetch("/api/admin/naac-documents/add", {
                method: "POST",
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to upload document");
            }

            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "NAAC Supportive Document uploaded successfully!",
                confirmButtonColor: "#234E70",
            });

            // Reset form
            setFormData({
                criteria: "",
                subpoint: "",
                metric_no: "",
                metric_name: "",
            });
            setSelectedFile(null);
            const fileInput = document.getElementById("file-upload");
            if (fileInput) fileInput.value = "";

        } catch (error) {
            console.error("Upload Error:", error);
            Swal.fire({
                icon: "error",
                title: "Upload Failed",
                text: error.message || "Something went wrong. Please try again.",
                confirmButtonColor: "#234E70",
            });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <Link
                            href="/department"
                            className="flex items-center text-sm font-medium text-gray-500 hover:text-[#234E70] transition-colors mb-2"
                        >
                            <FiArrowLeft className="mr-2" /> Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-extrabold text-[#234E70]">
                            Add NAAC Supportive Document
                        </h1>
                        <p className="mt-1 text-gray-500">
                            Upload documents for NAAC criteria and metrics
                        </p>
                    </div>
                    <div className="hidden sm:block">
                        <Link
                            href="/department/naac-documents/manage"
                            className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-bold rounded-full text-white bg-gradient-to-r from-[#234E70] to-[#0097B2] shadow-lg hover:shadow-xl transition-all"
                        >
                            Manage Documents
                        </Link>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[2rem] shadow-2xl shadow-[#234E70]/5 p-8 sm:p-12 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Criteria */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 tracking-wider uppercase mb-3">
                                    NAAC Criteria *
                                </label>
                                <select
                                    required
                                    name="criteria"
                                    value={formData.criteria}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium"
                                >
                                    <option value="">Select Criteria</option>
                                    <option value="CRITERION 1">CRITERION 1: Curriculum Design</option>
                                    <option value="CRITERION 2">CRITERION 2: Faculty Resources</option>
                                    <option value="CRITERION 3">CRITERION 3: Infrastructure</option>
                                    <option value="CRITERION 4">CRITERION 4: Financial Resources & Management</option>
                                    <option value="CRITERION 5">CRITERION 5: Learning & Teaching</option>
                                    <option value="CRITERION 6">CRITERION 6: Extended Curricular Engagements</option>
                                    <option value="CRITERION 7">CRITERION 7: Governance and Administration</option>
                                    <option value="CRITERION 8">CRITERION 8: Student Outcomes</option>
                                    <option value="CRITERION 9">CRITERION 9: Research & Innovation Outcomes</option>
                                    <option value="CRITERION 10">CRITERION 10: Sustainability Outcomes (Including Green Initiatives)</option>
                                </select>
                            </div>

                            {/* Subpoint */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 tracking-wider uppercase mb-3">
                                    Criteria Subpoint *
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="subpoint"
                                    value={formData.subpoint}
                                    onChange={handleChange}
                                    placeholder="e.g. 1.1 Curricular Planning and Implementation"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium"
                                />
                            </div>

                            {/* Metric No */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 tracking-wider uppercase mb-3">
                                    Metric No *
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="metric_no"
                                    value={formData.metric_no}
                                    onChange={handleChange}
                                    placeholder="e.g. 1.1.1"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium"
                                />
                            </div>

                            {/* Metric Name */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 tracking-wider uppercase mb-3">
                                    Metric Name (Description) *
                                </label>
                                <textarea
                                    required
                                    name="metric_name"
                                    value={formData.metric_name}
                                    onChange={handleChange}
                                    rows="1"
                                    placeholder="Enter full metric description..."
                                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium"
                                />
                            </div>
                        </div>

                        {/* File Upload Area */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 tracking-wider uppercase mb-3">
                                Support Document (PDF) *
                            </label>
                            <div className={`
                                relative border-3 border-dashed rounded-[2rem] p-10 text-center transition-all
                                ${selectedFile
                                    ? "border-[#0097B2] bg-cyan-50/30"
                                    : "border-gray-200 bg-gray-50 hover:border-[#234E70]/30 hover:bg-gray-100/50"}
                            `}>
                                <input
                                    id="file-upload"
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />

                                {selectedFile ? (
                                    <div className="flex flex-col items-center animate-fade-in">
                                        <div className="w-16 h-16 bg-[#0097B2] text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                                            <FiCheck size={32} />
                                        </div>
                                        <p className="text-lg font-bold text-[#234E70] mb-1 truncate max-w-xs px-4">
                                            {selectedFile.name}
                                        </p>
                                        <p className="text-sm text-[#0097B2] font-semibold">
                                            Ready for upload • {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                                        </p>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setSelectedFile(null);
                                                document.getElementById("file-upload").value = "";
                                            }}
                                            className="mt-4 text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-1 uppercase tracking-widest"
                                        >
                                            <FiX /> Remove File
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center">
                                        <div className="w-16 h-16 bg-white border border-gray-100 text-gray-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                            <FiUpload size={32} />
                                        </div>
                                        <p className="text-xl font-bold text-gray-600 mb-1">Click or drag PDF here</p>
                                        <p className="text-sm text-gray-400">PDF documents only, max size 50MB</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={uploading}
                                className={`
                                    w-full py-5 rounded-[1.5rem] text-white font-black text-lg uppercase tracking-[0.2em] shadow-2xl transition-all
                                    ${uploading
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:scale-[1.02] active:scale-[0.98] hover:shadow-cyan-500/25"}
                                `}
                            >
                                {uploading ? (
                                    <div className="flex items-center justify-center gap-3">
                                        <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Uploading...
                                    </div>
                                ) : "Upload Document"}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <Link
                        href="/department/naac-documents/manage"
                        className="text-sm font-bold text-[#234E70] uppercase tracking-wider hover:underline"
                    >
                        View & Manage Existing Documents
                    </Link>
                </div>
            </div>
        </div>
    );
}
