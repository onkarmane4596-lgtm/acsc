"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FiTrash2, FiEdit2, FiX, FiUploadCloud, FiActivity, FiLayers, FiCalendar } from "react-icons/fi";

export default function ManageExtensionActivitiesPage() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);

    // Edit State
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editId, setEditId] = useState(null);
    const [editForm, setEditForm] = useState({ academic_year: "", activity_type: "", activity_name: "" });
    const [editPdf, setEditPdf] = useState(null);

    const loadData = async () => {
        setLoading(true);
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const { dept_id } = JSON.parse(deptData);

            const res = await fetch(`/api/department/extension-activities/list?dept_id=${dept_id}`);
            if (res.ok) {
                setList(await res.json());
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Delete Record?",
            text: "This cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            confirmButtonText: "Yes, delete"
        });

        if (!result.isConfirmed) return;

        try {
            const res = await fetch(`/api/department/extension-activities/delete?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                Swal.fire("Deleted", "Record removed.", "success");
                loadData();
            } else {
                Swal.fire("Error", "Failed to delete.", "error");
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleEditClick = (item) => {
        setEditId(item.id);
        setEditForm({
            academic_year: item.academic_year,
            activity_type: item.activity_type,
            activity_name: item.activity_name
        });
        setEditPdf(null);
        setIsEditOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        const deptData = localStorage.getItem("department");
        if (!deptData) return;
        const { dept_id } = JSON.parse(deptData);

        try {
            const formData = new FormData();
            formData.append("id", editId);
            formData.append("dept_id", dept_id);
            formData.append("academic_year", editForm.academic_year);
            formData.append("activity_type", editForm.activity_type);
            formData.append("activity_name", editForm.activity_name);
            if (editPdf) formData.append("pdf", editPdf);

            const res = await fetch("/api/department/extension-activities/update", {
                method: "PUT",
                body: formData
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            Swal.fire("Updated!", "Changes saved successfully.", "success");
            setIsEditOpen(false);
            loadData();

        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-extrabold text-[#234E70] uppercase">
                        Extension Activities & Best Practices
                    </h1>
                    <div className="h-1 w-32 bg-[#0097B2] mx-auto mt-2 rounded-full"></div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="bg-[#234E70] text-white p-3 font-bold border-l-4 border-[#FBBF24]">
                        Activity List
                    </div>
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-gray-200">
                                <th className="p-4 text-center font-bold text-gray-800 w-20 border-r border-gray-200">Sr. No.</th>
                                <th className="p-4 text-center font-bold text-gray-800 border-r border-gray-200">Year</th>
                                <th className="p-4 text-center font-bold text-gray-800 border-r border-gray-200">Type</th>
                                <th className="p-4 text-center font-bold text-gray-800 border-r border-gray-200">Name of Activity</th>
                                <th className="p-4 text-center font-bold text-gray-800 w-32">View Details</th>
                                <th className="p-4 text-center font-bold text-gray-800 w-40">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {loading ? (
                                <tr><td colSpan="6" className="p-8 text-center text-gray-500">Loading...</td></tr>
                            ) : list.length === 0 ? (
                                <tr><td colSpan="6" className="p-8 text-center text-gray-500">No records found</td></tr>
                            ) : (
                                list.map((item, index) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4 text-center text-gray-700 font-medium border-r border-gray-200">{index + 1}</td>
                                        <td className="p-4 text-center text-gray-800 font-medium border-r border-gray-200">{item.academic_year}</td>
                                        <td className="p-4 text-center text-gray-800 font-medium border-r border-gray-200">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.activity_type === 'Best Practice' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                                {item.activity_type}
                                            </span>
                                        </td>
                                        <td className="p-4 text-center text-gray-800 font-medium border-r border-gray-200">{item.activity_name}</td>
                                        <td className="p-4 text-center border-r border-gray-200">
                                            {item.pdf_url ? (
                                                <a
                                                    href={item.pdf_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-block text-blue-600 font-bold hover:underline"
                                                >
                                                    View
                                                </a>
                                            ) : (
                                                <span className="text-gray-400 italic">No File</span>
                                            )}
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() => handleEditClick(item)}
                                                    className="p-2 text-[#0097B2] bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors"
                                                    title="Edit"
                                                >
                                                    <FiEdit2 />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 text-red-500 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                                                    title="Delete"
                                                >
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            {isEditOpen && (
                <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl animate-fade-in relative overflow-hidden">
                        <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-6 text-white text-center">
                            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                                <FiEdit2 /> Edit Extension Activity
                            </h2>
                            <button
                                onClick={() => setIsEditOpen(false)}
                                className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                            >
                                <FiX className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-8">
                            <form onSubmit={handleEditSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                        <FiCalendar className="text-[#0097B2]" /> Academic Year
                                    </label>
                                    <input
                                        type="text"
                                        value={editForm.academic_year}
                                        onChange={(e) => setEditForm({ ...editForm, academic_year: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                        <FiLayers className="text-[#0097B2]" /> Type
                                    </label>
                                    <select
                                        value={editForm.activity_type}
                                        onChange={(e) => setEditForm({ ...editForm, activity_type: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                    >
                                        <option value="Extension Activity">Extension Activity</option>
                                        <option value="Best Practice">Best Practice</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                        <FiActivity className="text-[#0097B2]" /> Activity Name
                                    </label>
                                    <input
                                        type="text"
                                        value={editForm.activity_name}
                                        onChange={(e) => setEditForm({ ...editForm, activity_name: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Update Report PDF (Optional)</label>
                                    <div className="flex items-center gap-3">
                                        <label className="cursor-pointer flex-1">
                                            <div className="px-4 py-3 border border-gray-300 rounded-xl text-center hover:bg-gray-50 text-gray-600 text-sm flex items-center justify-center gap-2 transition-colors">
                                                <FiUploadCloud className="text-[#0097B2]" />
                                                {editPdf ? editPdf.name : "Choose new PDF..."}
                                            </div>
                                            <input type="file" accept=".pdf" className="hidden" onChange={(e) => setEditPdf(e.target.files[0])} />
                                        </label>
                                        {editPdf && (
                                            <button type="button" onClick={() => setEditPdf(null)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg">
                                                <FiX />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">
                                    Save Changes
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            <style jsx>{`
                @keyframes fade-in {
                  from { opacity: 0; transform: scale(0.95); }
                  to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in { animation: fade-in 0.2s ease-out; }
            `}</style>
        </div>
    );
}
