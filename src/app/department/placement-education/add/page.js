"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiSave, FiCalendar, FiUsers, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

export default function AddPlacementEducationPage() {
    const [formData, setFormData] = useState({
        academic_year: "",
        higher_education_count: "",
        placement_count: ""
    });
    const [loading, setLoading] = useState(false);
    const [deptId, setDeptId] = useState(null);

    useEffect(() => {
        const deptData = localStorage.getItem("department");
        if (deptData) {
            setDeptId(JSON.parse(deptData).dept_id);
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!deptId) return;

        setLoading(true);
        try {
            const res = await fetch("/api/department/placement-education/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    dept_id: deptId,
                    ...formData
                })
            });

            if (res.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: "Data added successfully!",
                    confirmButtonColor: "#0097B2"
                });
                setFormData({
                    academic_year: "",
                    higher_education_count: "",
                    placement_count: ""
                });
            } else {
                throw new Error("Failed to add data");
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Something went wrong!",
                confirmButtonColor: "#0097B2"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="mb-8">
                    <Link href="/department/dashboard" className="flex items-center text-[#234E70] hover:underline mb-4">
                        <FiArrowLeft className="mr-2" /> Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-bold text-[#234E70]">Add Placement & Higher Education</h1>
                    <p className="text-gray-500">Record year-wise student progression data</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-6">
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
                                placeholder="e.g. 2023-24"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <FiUsers className="text-[#0097B2]" /> Higher Education Count
                                </label>
                                <input
                                    type="number"
                                    name="higher_education_count"
                                    value={formData.higher_education_count}
                                    onChange={handleChange}
                                    required
                                    placeholder="Number of students"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <FiUsers className="text-[#0097B2]" /> Placement Count
                                </label>
                                <input
                                    type="number"
                                    name="placement_count"
                                    value={formData.placement_count}
                                    onChange={handleChange}
                                    required
                                    placeholder="Number of students"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${loading ? 'bg-gray-400' : 'bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:shadow-lg'}`}
                        >
                            <FiSave /> {loading ? "Saving..." : "Save Data"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
