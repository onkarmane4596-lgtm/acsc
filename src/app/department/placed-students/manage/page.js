"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiTrash2, FiSearch, FiArrowLeft, FiPlus, FiUser, FiBriefcase, FiDollarSign } from "react-icons/fi";
import Link from "next/link";

export default function ManagePlacedStudentsPage() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deptId, setDeptId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchStudents = async (id) => {
        try {
            const res = await fetch(`/api/department/placed-students/list?dept_id=${id}`);
            const result = await res.json();
            if (result.success) {
                setStudents(result.data);
            }
        } catch (error) {
            console.error("Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const deptData = localStorage.getItem("department");
        if (deptData) {
            const id = JSON.parse(deptData).dept_id;
            setDeptId(id);
            fetchStudents(id);
        }
    }, []);

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete the student profile and photo!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!"
        });

        if (confirm.isConfirmed) {
            try {
                const res = await fetch(`/api/department/placed-students/delete/${id}`, {
                    method: "DELETE"
                });
                if (res.ok) {
                    Swal.fire("Deleted!", "Profile has been removed.", "success");
                    setStudents(prev => prev.filter(s => s.id !== id));
                }
            } catch (error) {
                Swal.fire("Error", "Failed to delete record.", "error");
            }
        }
    };

    const filteredStudents = students.filter(s =>
        s.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.designation.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <Link href="/department/dashboard" className="flex items-center text-[#234E70] hover:underline mb-2 text-sm font-medium">
                            <FiArrowLeft className="mr-2" /> Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-extrabold text-[#234E70]">Manage Placed Student Profiles</h1>
                        <p className="text-gray-500 font-medium tracking-tight">Showcase your successful alumni and their achievements</p>
                    </div>
                    <Link
                        href="/department/placed-students/add"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-[#234E70] to-[#0097B2] shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                    >
                        <FiPlus className="mr-2" size={20} /> Add Student
                    </Link>
                </div>

                <div className="mb-6 relative">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-[#0097B2] focus:outline-none transition-all shadow-sm font-medium"
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <div key={student.id} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all duration-500">
                                    <div className="h-48 relative overflow-hidden bg-slate-100">
                                        {student.photo_url ? (
                                            <img src={student.photo_url} alt={student.student_name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                <FiUser size={64} />
                                            </div>
                                        )}
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm text-xs font-bold text-[#0097B2]">
                                            {student.academic_year}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-[#234E70] mb-3 group-hover:text-[#0097B2] transition-colors line-clamp-1">{student.student_name}</h3>

                                        <div className="space-y-3 mb-6">
                                            <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                                <div className="p-2 bg-blue-50 text-[#0097B2] rounded-lg">
                                                    <FiBriefcase />
                                                </div>
                                                <span className="line-clamp-1">{student.designation}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                                    <FiDollarSign />
                                                </div>
                                                <span className="font-bold text-gray-700">{student.package}</span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleDelete(student.id)}
                                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all font-bold text-sm shadow-sm"
                                        >
                                            <FiTrash2 size={16} /> Remove Profile
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                                <p className="text-gray-500 font-medium italic">No student profiles found matching your search.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
