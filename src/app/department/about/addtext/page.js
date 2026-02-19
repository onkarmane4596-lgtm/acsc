"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import RichTextEditor from "../../components/RichTextEditor";

export default function AddTextPage() {
    const [form, setForm] = useState({
        title: "",
        content: "",
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleContentChange = (html) => {
        setForm(prev => ({ ...prev, content: html }));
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

        if (!form.title || !form.content || form.content === "<p></p>") {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please fill in all fields",
                confirmButtonColor: "#dc2626",
            });
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/department/about/addText", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    dept_id: dept_id,
                    content: form.content,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                await Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: "Text content added successfully",
                    confirmButtonColor: "#2563eb",
                });

                // Reset form
                setForm({ title: "", content: "" });
                // We reset content by passing empty string to RichTextEditor value prop
            } else {
                await Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: data.error || "Failed to add text content",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to add text content. Please try again.",
                confirmButtonColor: "#dc2626",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    Add Text - About Department
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title Field */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter title"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            required
                        />
                    </div>

                    {/* Rich Text Editor */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Content
                        </label>

                        <RichTextEditor
                            value={form.content}
                            onChange={handleContentChange}
                        />

                        <p className="text-sm text-gray-500 mt-2">
                            Use the toolbar above to format your text (Bullets, Bold, Headings)
                        </p>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center">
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
                                    Saving...
                                </span>
                            ) : (
                                "Save Content"
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setForm({ title: "", content: "" });
                            }}
                            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                        >
                            Clear Form
                        </button>
                    </div>
                </form>

                {/* Preview Section */}
                {(form.title || form.content) && (
                    <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">
                            Preview
                        </h3>
                        {form.title && (
                            <h2 className="text-2xl font-bold text-gray-800 mb-3">
                                {form.title}
                            </h2>
                        )}
                        {form.content && (
                            <div
                                className="text-gray-700 leading-relaxed prose max-w-none"
                                dangerouslySetInnerHTML={{ __html: form.content }}
                            />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
