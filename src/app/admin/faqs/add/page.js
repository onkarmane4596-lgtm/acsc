"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { FiArrowLeft, FiHelpCircle, FiCheck, FiType, FiMessageSquare, FiInfo } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoading } from "@/context/LoadingContext";

export default function AddFaqPage() {
    const router = useRouter();
    const { setLoading } = useLoading();
    const [formData, setFormData] = useState({
        question: "",
        answer: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/admin/faqs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to add FAQ");
            }

            setLoading(false);
            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "FAQ added successfully!",
                confirmButtonColor: "#234E70",
            });

            router.push("/admin/faqs/manage");

        } catch (error) {
            setLoading(false);
            console.error("Submission Error:", error);
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: error.message || "Something went wrong.",
                confirmButtonColor: "#234E70",
            });
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] bg-[#F0F4F8] flex items-center justify-center p-6 overflow-hidden">
            <div className="max-w-4xl w-full flex flex-col h-full max-h-[550px]">
                
                {/* Minimal Header */}
                <div className="flex items-end justify-between mb-4 px-2">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[#0097B2]">
                                <FiHelpCircle size={20} />
                            </div>
                            <h1 className="text-2xl font-black text-[#234E70] tracking-tight uppercase leading-none">New FAQ</h1>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-1">Knowledge Base Management</p>
                    </div>
                    <Link href="/admin/faqs/manage" className="flex items-center gap-2 text-[10px] font-black text-[#0097B2] uppercase tracking-widest hover:text-[#234E70] transition-colors pb-1">
                        <FiArrowLeft /> Back to Manage
                    </Link>
                </div>

                {/* Main Content Card */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-300/40 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Left Panel: Info (35%) */}
                    <div className="md:w-[35%] bg-[#234E70] p-10 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#0097B2]/20 rounded-full -ml-12 -mb-12 blur-xl"></div>
                        
                        <div className="relative z-10 space-y-6">
                            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
                                <FiInfo size={28} className="text-[#0097B2]" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white leading-tight uppercase tracking-tight">Helpful Tips</h3>
                                <p className="text-blue-100/60 text-[10px] font-bold uppercase tracking-wider mt-1">For better user experience</p>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex gap-3 items-start">
                                    <div className="mt-1 p-0.5 bg-[#0097B2] rounded-full"><FiCheck size={10} className="text-white" /></div>
                                    <p className="text-xs text-blue-100/80 font-medium">Keep questions concise and focused on a single topic.</p>
                                </li>
                                <li className="flex gap-3 items-start">
                                    <div className="mt-1 p-0.5 bg-[#0097B2] rounded-full"><FiCheck size={10} className="text-white" /></div>
                                    <p className="text-xs text-blue-100/80 font-medium">Use clear, simple language for answers.</p>
                                </li>
                                <li className="flex gap-3 items-start">
                                    <div className="mt-1 p-0.5 bg-[#0097B2] rounded-full"><FiCheck size={10} className="text-white" /></div>
                                    <p className="text-xs text-blue-100/80 font-medium">Structure long answers with bullet points if possible.</p>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Panel: Form Fields (65%) */}
                    <div className="md:w-[65%] p-10 flex flex-col justify-center space-y-6">
                        
                        {/* Question */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiType className="text-[#0097B2]" /> Question *
                            </label>
                            <input
                                required
                                name="question"
                                value={formData.question}
                                onChange={handleChange}
                                placeholder="e.g. What are the admission requirements for Science faculty?"
                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm"
                            />
                        </div>

                        {/* Answer */}
                        <div className="space-y-2 flex-1 flex flex-col">
                            <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                <FiMessageSquare className="text-[#0097B2]" /> Detailed Answer *
                            </label>
                            <textarea
                                required
                                name="answer"
                                value={formData.answer}
                                onChange={handleChange}
                                placeholder="Provide a clear and helpful response here..."
                                className="w-full flex-1 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#0097B2]/30 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-slate-700 shadow-sm resize-none min-h-[150px]"
                            />
                        </div>

                        {/* Submit Actions */}
                        <div className="pt-4 flex gap-4">
                            <button
                                onClick={() => router.back()}
                                type="button"
                                className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-sm"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="flex-1 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-[#0097B2]/20 hover:shadow-[#0097B2]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                            >
                                <FiCheck size={18} /> Publish FAQ
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
