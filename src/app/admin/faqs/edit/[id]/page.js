
"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiArrowLeft, FiHelpCircle } from "react-icons/fi";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

export default function EditFaqPage() {
    const router = useRouter();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        question: "",
        answer: "",
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchFaq();
    }, [id]);

    const fetchFaq = async () => {
        try {
            const res = await fetch(`/api/admin/faqs/${id}`);
            const data = await res.json();
            if (data.success) {
                setFormData({
                    question: data.data.question,
                    answer: data.data.answer,
                });
            } else {
                Swal.fire("Error", "FAQ not found", "error");
                router.push("/admin/faqs/manage");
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);

        try {
            const res = await fetch(`/api/admin/faqs/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to update FAQ");
            }

            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "FAQ updated successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/faqs/manage");

        } catch (error) {
            console.error("Update Error:", error);
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: error.message || "Something went wrong. Please try again.",
                confirmButtonColor: "#234E70",
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-[#234E70]">Loading...</div>;

    return (
        <div className="h-full bg-[#F8FAFC] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <Link
                            href="/admin/faqs/manage"
                            className="flex items-center text-xs font-medium text-gray-500 hover:text-[#234E70] transition-colors mb-1"
                        >
                            <FiArrowLeft className="mr-2" /> Back to Manage
                        </Link>
                        <h1 className="text-2xl font-black text-[#234E70] flex items-center gap-2">
                            <FiHelpCircle className="text-[#0097B2]" />
                            Edit FAQ
                        </h1>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[1.5rem] shadow-xl shadow-[#234E70]/5 p-6 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* Question */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase mb-2 tracking-wider">
                                Question *
                            </label>
                            <input
                                required
                                type="text"
                                name="question"
                                value={formData.question}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm"
                            />
                        </div>

                        {/* Answer */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase mb-2 tracking-wider">
                                Answer *
                            </label>
                            <textarea
                                required
                                name="answer"
                                value={formData.answer}
                                onChange={handleChange}
                                rows={5}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0097B2] focus:border-transparent outline-none transition-all font-medium text-sm resize-none"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={submitting}
                                className={`
                                    w-full py-4 rounded-xl text-white font-black text-sm uppercase tracking-[0.2em] shadow-lg transition-all
                                    ${submitting
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:scale-[1.01] active:scale-[0.99] hover:shadow-cyan-500/25"}
                                `}
                            >
                                {submitting ? "Processing..." : "Update FAQ"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
