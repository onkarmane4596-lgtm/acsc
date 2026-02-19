"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddPhDCandidatePage() {
    const [formData, setFormData] = useState({
        candidate_name: "",
        guide_name: "",
        status: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
            Object.keys(formData).forEach(key => data.append(key, formData[key]));

            const res = await fetch("/api/department/phd-candidates/add", {
                method: "POST",
                body: data
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            Swal.fire({
                title: "Success",
                text: "Ph.D Candidate added successfully",
                icon: "success",
                confirmButtonColor: "#0097B2"
            });
            setFormData({
                candidate_name: "",
                guide_name: "",
                status: ""
            });

        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8 text-center animate-fade-in">
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#234E70] to-[#0097B2] mb-2 uppercase tracking-wide">
                        Add Ph.D Candidate
                    </h1>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Name of Ph.D Student</label>
                            <input
                                type="text"
                                name="candidate_name"
                                value={formData.candidate_name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                placeholder="Enter student name (e.g. Mr. D.L. Kamble)"
                            />
                        </div>

                        {/* Guide Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Name of Guide</label>
                            <input
                                type="text"
                                name="guide_name"
                                value={formData.guide_name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                placeholder="Enter guide name (e.g. Dr. L.D. Kadam)"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
                            <input
                                type="text"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                placeholder="e.g. Awarded in 2018"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all"
                        >
                            {loading ? "Adding..." : "Add Candidate"}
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
