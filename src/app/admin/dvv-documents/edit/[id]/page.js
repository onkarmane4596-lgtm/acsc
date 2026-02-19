"use client";

import { useState, useEffect, use } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiCheck, FiX, FiArrowLeft, FiFileText, FiSave } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EditDvvDocumentPage({ params }) {
    const router = useRouter();
    const { id } = use(params);
    
    const [formData, setFormData] = useState({
        criteria: "",
        subpoint: "",
        metric_no: "",
        metric_name: "",
    });
    const [existingFile, setExistingFile] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchDocument();
    }, [id]);

    const fetchDocument = async () => {
        try {
            const res = await fetch(`/api/admin/dvv-documents/${id}`);
            const result = await res.json();
            if (result.success) {
                setFormData({
                    criteria: result.data.criteria,
                    subpoint: result.data.subpoint,
                    metric_no: result.data.metric_no,
                    metric_name: result.data.metric_name,
                });
                setExistingFile(result.data.document_path);
            } else {
                Swal.fire("Error", "Document not found", "error");
                router.push("/admin/dvv-documents/manage");
            }
        } catch (error) {
            console.error("Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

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
        setSaving(true);

        try {
            const data = new FormData();
            data.append("criteria", formData.criteria);
            data.append("subpoint", formData.subpoint);
            data.append("metric_no", formData.metric_no);
            data.append("metric_name", formData.metric_name);
            if (selectedFile) {
                data.append("file", selectedFile);
            }

            const res = await fetch(`/api/admin/dvv-documents/${id}`, {
                method: "POST",
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to update document");
            }

            await Swal.fire({
                icon: "success",
                title: "Updated",
                text: "DVV Document updated successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/dvv-documents/manage");

        } catch (error) {
            console.error("Update Error:", error);
            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text: error.message || "Something went wrong. Please try again.",
                confirmButtonColor: "#234E70",
            });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
            <div className="w-12 h-12 border-4 border-[#0097B2] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-6 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <Link
                            href="/admin/dvv-documents/manage"
                            className="flex items-center text-xs font-semibold text-gray-400 hover:text-[#234E70] transition-colors mb-1"
                        >
                            <FiArrowLeft className="mr-1" /> Back to Manage
                        </Link>
                        <h1 className="text-2xl font-extrabold text-[#234E70] flex items-center gap-2">
                            <FiFileText className="text-[#0097B2]" />
                            Edit DVV Document
                        </h1>
                        <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">
                            Modify document details and evidence
                        </p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[1.5rem] shadow-xl shadow-[#234E70]/5 p-6 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Criteria Selection */}
                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1.5">
                                    NAAC Criteria *
                                </label>
                                <select
                                    required
                                    name="criteria"
                                    value={formData.criteria}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium appearance-none text-sm"
                                >
                                    <option value="">Select Criteria</option>
                                    <option value="CRITERION 1: Curriculum Design">CRITERION 1: Curriculum Design</option>
                                    <option value="CRITERION 2: Faculty Resources">CRITERION 2: Faculty Resources</option>
                                    <option value="CRITERION 3: Infrastructure">CRITERION 3: Infrastructure</option>
                                    <option value="CRITERION 4: Financial Resources & Management">CRITERION 4: Financial Resources & Management</option>
                                    <option value="CRITERION 5: Learning & Teaching">CRITERION 5: Learning & Teaching</option>
                                    <option value="CRITERION 6: Extended Curricular Engagements">CRITERION 6: Extended Curricular Engagements</option>
                                    <option value="CRITERION 7: Governance and Administration">CRITERION 7: Governance and Administration</option>
                                    <option value="CRITERION 8: Student Outcomes">CRITERION 8: Student Outcomes</option>
                                    <option value="CRITERION 9: Research & Innovation Outcomes">CRITERION 9: Research & Innovation Outcomes</option>
                                    <option value="CRITERION 10: Sustainability Outcomes (Including Green Initiatives)">CRITERION 10: Sustainability Outcomes (Including Green Initiatives)</option>
                                </select>
                            </div>

                            {/* Subpoint */}
                            <div>
                                <label className="block text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1.5">
                                    Key Indicator (Subpoint) *
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="subpoint"
                                    value={formData.subpoint}
                                    onChange={handleChange}
                                    placeholder="e.g. 1.1"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm"
                                />
                            </div>

                            {/* Metric No */}
                            <div>
                                <label className="block text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1.5">
                                    Metric No *
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="metric_no"
                                    value={formData.metric_no}
                                    onChange={handleChange}
                                    placeholder="e.g. 1.1.1"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm"
                                />
                            </div>

                            {/* Metric Name */}
                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1.5">
                                    Metric Name *
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="metric_name"
                                    value={formData.metric_name}
                                    onChange={handleChange}
                                    placeholder="e.g. Curricular Planning and Implementation"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm"
                                />
                            </div>
                        </div>

                        {/* File Upload Area */}
                        <div>
                            <label className="block text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1.5">
                                Supporting Document {selectedFile || existingFile ? "" : "*"}
                            </label>
                            <div className={`
                                relative border-2 border-dashed rounded-[1.5rem] p-6 text-center transition-all
                                ${selectedFile
                                    ? "border-[#0097B2] bg-cyan-50/30"
                                    : "border-gray-100 bg-gray-50/50 hover:border-[#0097B2]/30 hover:bg-gray-50"}
                            `}>
                                <input
                                    id="file-upload"
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />

                                {selectedFile ? (
                                    <div className="flex items-center justify-center gap-4 animate-fade-in">
                                        <div className="w-10 h-10 bg-[#0097B2] text-white rounded-lg flex items-center justify-center shadow-lg">
                                            <FiCheck size={20} />
                                        </div>
                                        <div className="text-left flex-1 truncate">
                                            <p className="text-sm font-bold text-[#234E70] truncate">
                                                {selectedFile.name}
                                            </p>
                                            <p className="text-[10px] text-[#0097B2] font-black uppercase tracking-widest text-nowrap">
                                                New File Ready
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setSelectedFile(null);
                                                document.getElementById("file-upload").value = "";
                                            }}
                                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                        >
                                            <FiX size={18} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center py-2">
                                        <div className="mb-2 text-[#234E70] opacity-40">
                                            <FiFileText size={24} />
                                        </div>
                                        {existingFile ? (
                                            <div className="text-center">
                                                <p className="text-sm font-bold text-[#234E70]">Existing File: {existingFile.split('/').pop()}</p>
                                                <p className="text-[9px] text-gray-400 font-semibold uppercase mt-1">Click to Replace with New PDF</p>
                                            </div>
                                        ) : (
                                            <>
                                                <p className="text-sm font-bold text-gray-500">Drop PDF document here or <span className="text-[#0097B2]">browse</span></p>
                                                <p className="text-[9px] text-gray-400 font-semibold uppercase mt-1">PDF Only • Maximum 50MB</p>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={saving}
                                className={`
                                    w-full py-4 rounded-xl text-white font-black text-sm uppercase tracking-[0.2em] shadow-lg transition-all
                                    ${saving
                                        ? "bg-gray-300 cursor-not-allowed"
                                        : "bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:scale-[1.01] active:scale-[0.99] hover:shadow-cyan-500/20"}
                                `}
                            >
                                {saving ? (
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Saving...
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2">
                                        <FiSave /> Update Document
                                    </div>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
