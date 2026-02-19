
"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiUpload, FiCheck, FiX, FiArrowLeft, FiAward } from "react-icons/fi";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

export default function EditAriiaRecordPage() {
    const router = useRouter();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        academic_year: "",
        ranking: "",
    });
    const [existingFileUrl, setExistingFileUrl] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null); // For new file
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchRecord();
    }, [id]);

    const fetchRecord = async () => {
        try {
            const res = await fetch(`/api/admin/ariia-report/${id}`);
            const data = await res.json();
            if (data.success) {
                setFormData({
                    academic_year: data.data.academic_year,
                    ranking: data.data.ranking || "",
                });
                setExistingFileUrl(data.data.report_url);
            } else {
                Swal.fire("Error", "Record not found", "error");
                router.push("/admin/ariia-report/manage");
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

        setUploading(true);

        try {
            const data = new FormData();
            data.append("academic_year", formData.academic_year);
            data.append("ranking", formData.ranking);
            if (selectedFile) {
                data.append("file", selectedFile);
            }

            const res = await fetch(`/api/admin/ariia-report/${id}`, {
                method: "PUT",
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to update record");
            }

            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "ARIIA record updated successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/ariia-report/manage");

        } catch (error) {
            console.error("Update Error:", error);
            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text: error.message || "Something went wrong. Please try again.",
                confirmButtonColor: "#234E70",
            });
        } finally {
            setUploading(false);
        }
    };

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 15 }, (_, i) => {
        const year = currentYear - i;
        return `${year}-${String(year + 1).slice(-2)}`;
    });

    if (loading) return <div className="p-8 text-center text-[#234E70]">Loading...</div>;

    return (
        <div className="h-full bg-[#F8FAFC] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <Link
                            href="/admin/ariia-report/manage"
                            className="flex items-center text-xs font-medium text-gray-500 hover:text-[#234E70] transition-colors mb-1"
                        >
                            <FiArrowLeft className="mr-2" /> Back to Manage
                        </Link>
                        <h1 className="text-2xl font-black text-[#234E70] flex items-center gap-2">
                            <FiAward className="text-[#0097B2]" />
                            Edit ARIIA Record
                        </h1>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[1.5rem] shadow-xl shadow-[#234E70]/5 p-6 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Academic Year */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-2 tracking-wider">
                                    Academic Year *
                                </label>
                                <select
                                    required
                                    name="academic_year"
                                    value={formData.academic_year}
                                    onChange={handleChange}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm appearance-none"
                                >
                                    <option value="">Select Year</option>
                                    {years.map((year) => (
                                        <option key={year} value={year}>
                                            {year}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Ranking Details */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-2 tracking-wider">
                                    Ranking / Band (Optional)
                                </label>
                                <input
                                    type="text"
                                    name="ranking"
                                    value={formData.ranking}
                                    onChange={handleChange}
                                    placeholder="e.g. Rank 15, Band 101-150"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm"
                                />
                            </div>
                        </div>

                        {/* File Upload Area */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase mb-2 tracking-wider">
                                ARIIA Report (PDF Only)
                            </label>
                            
                            {/* Existing File Info */}
                            {!selectedFile && existingFileUrl && (
                                <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between">
                                    <span className="text-sm text-[#234E70] font-medium flex items-center">
                                        <FiCheck className="mr-2 text-green-500" /> Current File: <a href={existingFileUrl} target="_blank" className="underline ml-1">View PDF</a>
                                    </span>
                                </div>
                            )}

                            <div className={`
                                relative border-2 border-dashed rounded-[1.5rem] p-8 text-center transition-all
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
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 bg-[#0097B2] text-white rounded-xl flex items-center justify-center mb-3 shadow-lg">
                                            <FiCheck size={24} />
                                        </div>
                                        <p className="text-base font-bold text-[#234E70] mb-1 truncate max-w-xs px-4">
                                            {selectedFile.name}
                                        </p>
                                        <p className="text-[10px] text-[#0097B2] font-black uppercase tracking-widest">
                                            {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                                        </p>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setSelectedFile(null);
                                                document.getElementById("file-upload").value = "";
                                            }}
                                            className="mt-3 text-[10px] font-black text-red-500 hover:text-red-600 flex items-center gap-1 uppercase tracking-widest"
                                        >
                                            <FiX /> Cancel New Upload
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 bg-white border border-gray-100 text-gray-300 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                                            <FiUpload size={24} />
                                        </div>
                                        <p className="text-lg font-bold text-gray-600 mb-1">
                                            {existingFileUrl ? "Click to Replace PDF" : "Upload PDF"}
                                        </p>
                                        <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">PDF documents only • Max 50MB</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={uploading}
                                className={`
                                    w-full py-4 rounded-xl text-white font-black text-sm uppercase tracking-[0.2em] shadow-lg transition-all
                                    ${uploading
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:scale-[1.01] active:scale-[0.99] hover:shadow-cyan-500/25"}
                                `}
                            >
                                {uploading ? "Processing..." : "Update ARIIA Record"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
