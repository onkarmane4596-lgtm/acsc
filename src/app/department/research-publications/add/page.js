"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function AddResearchPublicationPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        title: "",
        journal: "",
        authors: "",
        year: "",
        linkType: "url", // 'url' or 'pdf'
        linkUrl: "",
    });
    const [pdfFile, setPdfFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLinkTypeChange = (type) => {
        setForm({ ...form, linkType: type, linkUrl: "" });
        setPdfFile(null);
    };

    const handlePdfChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                Swal.fire({
                    icon: "error",
                    title: "Invalid File",
                    text: "Please upload a PDF file only",
                    confirmButtonColor: "#dc2626",
                });
                return;
            }
            setPdfFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Get department ID from localStorage
        const deptData = localStorage.getItem("department");
        if (!deptData) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please login first",
                confirmButtonColor: "#dc2626",
            });
            return;
        }

        const department = JSON.parse(deptData);
        const dept_id = department.dept_id;

        // Validate link
        if (form.linkType === "url" && !form.linkUrl) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please provide a URL link",
                confirmButtonColor: "#dc2626",
            });
            return;
        }

        if (form.linkType === "pdf" && !pdfFile) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please upload a PDF file",
                confirmButtonColor: "#dc2626",
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("dept_id", dept_id);
            formData.append("title", form.title);
            formData.append("journal", form.journal);
            formData.append("authors", form.authors);
            formData.append("year", form.year);
            formData.append("link_type", form.linkType);

            if (form.linkType === "url") {
                formData.append("link_url", form.linkUrl);
            } else {
                formData.append("pdf", pdfFile);
            }

            const res = await fetch("/api/department/research-publications/add", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || result.details || "Failed to add publication");
            }

            await Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Research publication added successfully",
                confirmButtonColor: "#2563eb",
            });

            // Reset form
            setForm({
                title: "",
                journal: "",
                authors: "",
                year: "",
                linkType: "url",
                linkUrl: "",
            });
            setPdfFile(null);
        } catch (error) {
            console.error("Error adding publication:", error);
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Failed to add publication. Please try again.",
                confirmButtonColor: "#dc2626",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-10 h-10 mr-3 text-indigo-600"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                            />
                        </svg>
                        Add Research Publication
                    </h1>
                    <p className="text-gray-600 ml-13">Add a new research project or publication</p>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Title *
                            </label>
                            <textarea
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g., Band gap varied cuprous oxide (Cu2O) thin films as a tool for glucose sensing"
                                rows={3}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        {/* Journal */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Journal *
                            </label>
                            <input
                                type="text"
                                name="journal"
                                value={form.journal}
                                onChange={handleChange}
                                placeholder="e.g., Microchimica Acta"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        {/* Authors */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Authors *
                            </label>
                            <textarea
                                name="authors"
                                value={form.authors}
                                onChange={handleChange}
                                placeholder="e.g., Pavan K Pagare, AP Torane"
                                rows={2}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        {/* Year */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Year *
                            </label>
                            <input
                                type="number"
                                name="year"
                                value={form.year}
                                onChange={handleChange}
                                placeholder="e.g., 2016"
                                min="1900"
                                max="2100"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        {/* Link Type Selection */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                Link Type *
                            </label>
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => handleLinkTypeChange("url")}
                                    className={`flex-1 px-4 py-3 rounded-lg border-2 font-semibold transition ${form.linkType === "url"
                                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                                        : "border-gray-300 bg-white text-gray-700 hover:border-indigo-300"
                                        }`}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="w-5 h-5 mx-auto mb-1"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                                        />
                                    </svg>
                                    URL Link
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleLinkTypeChange("pdf")}
                                    className={`flex-1 px-4 py-3 rounded-lg border-2 font-semibold transition ${form.linkType === "pdf"
                                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                                        : "border-gray-300 bg-white text-gray-700 hover:border-indigo-300"
                                        }`}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="w-5 h-5 mx-auto mb-1"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                        />
                                    </svg>
                                    Upload PDF
                                </button>
                            </div>
                        </div>

                        {/* URL Input or PDF Upload */}
                        {form.linkType === "url" ? (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    URL Link *
                                </label>
                                <input
                                    type="url"
                                    name="linkUrl"
                                    value={form.linkUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com/paper.pdf"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                />
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Upload PDF *
                                </label>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={handlePdfChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                />
                                {pdfFile && (
                                    <p className="text-sm text-green-600 mt-2">
                                        Selected: {pdfFile.name}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Submit Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center">
                                        <svg
                                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            ></path>
                                        </svg>
                                        Adding Publication...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.5}
                                            stroke="currentColor"
                                            className="w-5 h-5 mr-2"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M12 4.5v15m7.5-7.5h-15"
                                            />
                                        </svg>
                                        Add Publication
                                    </span>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push("/department/research-publications/manage")}
                                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                            >
                                View All Publications
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
