"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiTrash2, FiSearch, FiArrowLeft, FiPlus, FiCalendar, FiUsers } from "react-icons/fi";
import Link from "next/link";

export default function ManagePlacementEducationPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deptId, setDeptId] = useState(null);

    const fetchData = async (id) => {
        try {
            const res = await fetch(`/api/department/placement-education/list?dept_id=${id}`);
            const result = await res.json();
            if (result.success) {
                setData(result.data);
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
            fetchData(id);
        }
    }, []);

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!"
        });

        if (confirm.isConfirmed) {
            try {
                const res = await fetch(`/api/department/placement-education/delete/${id}`, {
                    method: "DELETE"
                });
                if (res.ok) {
                    Swal.fire("Deleted!", "Record has been deleted.", "success");
                    setData(prev => prev.filter(item => item.id !== id));
                }
            } catch (error) {
                Swal.fire("Error", "Failed to delete record.", "error");
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <Link href="/department/dashboard" className="flex items-center text-[#234E70] hover:underline mb-2 text-sm font-medium">
                            <FiArrowLeft className="mr-2" /> Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-extrabold text-[#234E70]">Manage Placement & Higher Education</h1>
                        <p className="text-gray-500 font-medium">View and manage year-wise student progression data</p>
                    </div>
                    <Link
                        href="/department/placement-education/add"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-[#234E70] to-[#0097B2] shadow-lg hover:shadow-xl transition-all"
                    >
                        <FiPlus className="mr-2" size={20} /> Add New Entry
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-100">
                                        <th className="px-6 py-4 text-sm font-bold text-[#234E70] uppercase tracking-wider">Academic Year</th>
                                        <th className="px-6 py-4 text-sm font-bold text-[#234E70] uppercase tracking-wider">Higher Education</th>
                                        <th className="px-6 py-4 text-sm font-bold text-[#234E70] uppercase tracking-wider">Placements</th>
                                        <th className="px-6 py-4 text-sm font-bold text-[#234E70] uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {data.length > 0 ? (
                                        data.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-2 bg-blue-50 text-[#234E70] rounded-lg">
                                                            <FiCalendar />
                                                        </div>
                                                        <span className="font-bold text-gray-700">{item.academic_year}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <FiUsers className="text-[#0097B2]" />
                                                        <span className="font-medium text-gray-600">{item.higher_education_count} Students</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <FiUsers className="text-[#0097B2]" />
                                                        <span className="font-medium text-gray-600">{item.placement_count} Students</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="inline-flex items-center justify-center p-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                                        title="Delete Entry"
                                                    >
                                                        <FiTrash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-20 text-center text-gray-400 font-medium italic">
                                                No data records found for this department.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
