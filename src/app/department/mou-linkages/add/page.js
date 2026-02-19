"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { FiUploadCloud, FiActivity, FiLayers, FiCalendar, FiFileText, FiX } from "react-icons/fi";

export default function AddMouLinkagePage() {
    const [formData, setFormData] = useState({
        academic_year: "",
        activity_type: "MoU",
        activity_name: "",
        start_date: "",
        end_date: ""
    });
    const [pdfFile, setPdfFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileValidation = (file) => {
        if (file.type !== "application/pdf") {
            Swal.fire({ icon: "error", title: "Invalid File", text: "Only PDF files are allowed", confirmButtonColor: "#0097B2" });
            return false;
        }
        if (file.size > 10 * 1024 * 1024) { // 10MB
            Swal.fire({ icon: "error", title: "File Too Large", text: "Max size is 10MB", confirmButtonColor: "#0097B2" });
            return false;
        }
        return true;
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && handleFileValidation(file)) {
            setPdfFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const deptData = localStorage.getItem("department");
        if (!deptData) return;
        const { dept_id } = JSON.parse(deptData);

        setLoading(true);
        try {
            const data = new FormData();
            data.append("dept_id", dept_id);
            data.append("academic_year", formData.academic_year);
            data.append("activity_type", formData.activity_type);
            data.append("activity_name", formData.activity_name);
            data.append("start_date", formData.start_date);
            data.append("end_date", formData.end_date);
            if (pdfFile) data.append("pdf", pdfFile);

            const res = await fetch("/api/department/mou-linkages/add", {
                method: "POST",
                body: data
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            Swal.fire({
                title: "Success",
                text: "Added successfully",
                icon: "success",
                confirmButtonColor: "#0097B2"
            });

            setFormData({ academic_year: "", activity_type: "MoU", activity_name: "", start_date: "", end_date: "" });
            setPdfFile(null);

        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center animate-fade-in">
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#234E70] to-[#0097B2] mb-2 uppercase tracking-wide">
                        Add MoU / Linkage / Collaboration
                    </h1>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Academic Year */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                <FiCalendar className="text-[#0097B2]" /> Academic Year
                            </label>
                            <input
                                type="text"
                                name="academic_year"
                                value={formData.academic_year}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                placeholder="e.g., 2023-2024"
                            />
                        </div>

                        {/* Activity Type */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                <FiLayers className="text-[#0097B2]" /> Type
                            </label>
                            <select
                                name="activity_type"
                                value={formData.activity_type}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                            >
                                <option value="MoU">MoU</option>
                                <option value="Linkage">Linkage</option>
                                <option value="Collaboration">Collaboration</option>
                            </select>
                        </div>

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                <FiActivity className="text-[#0097B2]" /> Name of Organisation / Activity
                            </label>
                            <input
                                type="text"
                                name="activity_name"
                                value={formData.activity_name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                placeholder="Enter name..."
                            />
                        </div>

                        {/* Period Dates */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <FiCalendar className="text-[#0097B2]" /> Start Date
                                </label>
                                <input
                                    type="date"
                                    name="start_date"
                                    value={formData.start_date}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <FiCalendar className="text-[#0097B2]" /> End Date
                                </label>
                                <input
                                    type="date"
                                    name="end_date"
                                    value={formData.end_date}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* File Upload */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Upload Report / Details (PDF)</label>
                            {!pdfFile ? (
                                <div className="border-3 border-dashed border-gray-300 rounded-2xl p-6 hover:bg-cyan-50 hover:border-[#0097B2] transition-all text-center cursor-pointer group">
                                    <input type="file" id="pdf-upload" accept=".pdf" onChange={handleFileChange} className="hidden" />
                                    <label htmlFor="pdf-upload" className="cursor-pointer block">
                                        <FiUploadCloud className="w-10 h-10 text-gray-400 group-hover:text-[#0097B2] mx-auto mb-2 transition-colors" />
                                        <p className="font-semibold text-gray-500 group-hover:text-[#0097B2]">Click to upload PDF</p>
                                    </label>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4 bg-green-50 p-4 rounded-xl border border-green-200">
                                    <FiFileText className="w-8 h-8 text-green-600" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-800 text-sm">{pdfFile.name}</p>
                                        <p className="text-xs text-gray-500">{(pdfFile.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                    <button type="button" onClick={() => setPdfFile(null)} className="text-red-500 hover:text-red-700 p-2">
                                        <FiX />
                                    </button>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all"
                        >
                            {loading ? "Adding..." : "Add Item"}
                        </button>
                    </form>
                </div>
            </div>
            <style jsx>{`
                @keyframes fade-in {
                  from { opacity: 0; transform: translateY(-20px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in { animation: fade-in 0.6s ease-out; }
            `}</style>
        </div>
    );
}
