"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiSave, FiUser, FiBriefcase, FiDollarSign, FiCalendar, FiUpload, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

export default function AddPlacedStudentPage() {
    const [formData, setFormData] = useState({
        student_name: "",
        designation: "",
        package: "",
        academic_year: "",
        photo: null
    });
    const [loading, setLoading] = useState(false);
    const [deptId, setDeptId] = useState(null);
    const [preview, setPreview] = useState(null);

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

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, photo: file }));
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!deptId) return;

        setLoading(true);
        try {
            const data = new FormData();
            data.append("dept_id", deptId);
            data.append("student_name", formData.student_name);
            data.append("designation", formData.designation);
            data.append("package", formData.package);
            data.append("academic_year", formData.academic_year);
            if (formData.photo) data.append("photo", formData.photo);

            const res = await fetch("/api/department/placed-students/add", {
                method: "POST",
                body: data
            });

            if (res.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: "Student profile added successfully!",
                    confirmButtonColor: "#0097B2"
                });
                setFormData({
                    student_name: "",
                    designation: "",
                    package: "",
                    academic_year: "",
                    photo: null
                });
                setPreview(null);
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
                    <h1 className="text-3xl font-bold text-[#234E70]">Add Placed Student Profile</h1>
                    <p className="text-gray-500 font-medium">Create a detailed profile for a successfully placed student</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex justify-center mb-6">
                            <div className="relative group cursor-pointer" onClick={() => document.getElementById('photo-upload').click()}>
                                <div className="w-32 h-32 rounded-2xl bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden transition-all group-hover:border-[#0097B2]">
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <FiUpload className="text-gray-400 text-3xl group-hover:text-[#0097B2]" />
                                    )}
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-[#0097B2] text-white p-2 rounded-lg shadow-lg">
                                    <FiUpload size={14} />
                                </div>
                                <input id="photo-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2 font-['Inter']">
                                <FiUser className="text-[#0097B2]" /> Student Name
                            </label>
                            <input
                                type="text"
                                name="student_name"
                                value={formData.student_name}
                                onChange={handleChange}
                                required
                                placeholder="Student Full Name"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none transition-all font-medium"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <FiBriefcase className="text-[#0097B2]" /> Designation / Company
                                </label>
                                <input
                                    type="text"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    placeholder="e.g. Software Engineer @ TCS"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <FiDollarSign className="text-[#0097B2]" /> Salary Package
                                </label>
                                <input
                                    type="text"
                                    name="package"
                                    value={formData.package}
                                    onChange={handleChange}
                                    placeholder="e.g. 4.5 LPA"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none transition-all font-medium"
                                />
                            </div>
                        </div>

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
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none transition-all font-medium"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${loading ? 'bg-gray-400' : 'bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:shadow-lg hover:-translate-y-1'}`}
                        >
                            <FiSave /> {loading ? "Uploading..." : "Save Profile"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
