"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FiEdit2, FiTrash2, FiSearch, FiUser, FiX } from "react-icons/fi";

export default function ManagePhDCandidatesPage() {
    const [candidates, setCandidates] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    // Edit Modal State
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const loadCandidates = async () => {
        setLoading(true);
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const { dept_id } = JSON.parse(deptData);

            const res = await fetch(`/api/department/phd-candidates/list?dept_id=${dept_id}`);
            if (res.ok) {
                const data = await res.json();
                setCandidates(data);
                setFiltered(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCandidates();
    }, []);

    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        setFiltered(candidates.filter(c =>
            c.candidate_name.toLowerCase().includes(lowerSearch) ||
            c.guide_name.toLowerCase().includes(lowerSearch) ||
            c.status.toLowerCase().includes(lowerSearch)
        ));
    }, [search, candidates]);

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Delete Candidate?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            confirmButtonText: "Yes, delete"
        });

        if (!result.isConfirmed) return;

        try {
            const res = await fetch(`/api/department/phd-candidates/delete?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                Swal.fire("Deleted", "Candidate removed.", "success");
                loadCandidates();
            } else {
                Swal.fire("Error", "Failed to delete.", "error");
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleEditClick = (candidate) => {
        setEditData(candidate);
        setIsEditOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("id", editData.id);
            formData.append("candidate_name", editData.candidate_name);
            formData.append("guide_name", editData.guide_name);
            formData.append("status", editData.status);

            const res = await fetch("/api/department/phd-candidates/update", {
                method: "PUT",
                body: formData
            });

            if (res.ok) {
                Swal.fire("Success", "Updated successfully", "success");
                setIsEditOpen(false);
                loadCandidates();
            } else {
                throw new Error("Update failed");
            }
        } catch (error) {
            Swal.fire("Error", "Failed to update", "error");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <h1 className="text-3xl font-extrabold text-[#234E70]">
                        PH.D. CANDIDATES
                    </h1>

                    <div className="relative w-full md:w-96">
                        <FiSearch className="absolute left-4 top-3.5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none shadow-sm"
                        />
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="p-4 text-center font-bold text-gray-700 w-20 border-r border-gray-200">Sr. No.</th>
                                <th className="p-4 text-center font-bold text-gray-700 border-r border-gray-200">Name of Ph. D. Student</th>
                                <th className="p-4 text-center font-bold text-gray-700 border-r border-gray-200">Name of Guide</th>
                                <th className="p-4 text-center font-bold text-gray-700 border-r border-gray-200">Status</th>
                                <th className="p-4 text-center font-bold text-gray-700 w-32">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {loading ? (
                                <tr><td colSpan="5" className="p-8 text-center text-gray-500">Loading...</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan="5" className="p-8 text-center text-gray-500">No candidates found</td></tr>
                            ) : (
                                filtered.map((candidate, index) => (
                                    <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4 text-center text-gray-700 font-medium border-r border-gray-200">{index + 1}</td>
                                        <td className="p-4 text-center text-gray-800 font-semibold border-r border-gray-200">{candidate.candidate_name}</td>
                                        <td className="p-4 text-center text-gray-800 font-semibold border-r border-gray-200">{candidate.guide_name}</td>
                                        <td className="p-4 text-center text-gray-800 font-semibold border-r border-gray-200">{candidate.status}</td>
                                        <td className="p-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button onClick={() => handleEditClick(candidate)} className="p-2 text-[#0097B2] bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors">
                                                    <FiEdit2 />
                                                </button>
                                                <button onClick={() => handleDelete(candidate.id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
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
            {isEditOpen && editData && (
                <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl animate-fade-in relative overflow-hidden">
                        <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] p-6 text-white text-center">
                            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                                <FiEdit2 /> Edit Candidate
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
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Name of Ph. D. Student</label>
                                    <input
                                        type="text"
                                        value={editData.candidate_name}
                                        onChange={(e) => setEditData({ ...editData, candidate_name: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Name of Guide</label>
                                    <input
                                        type="text"
                                        value={editData.guide_name}
                                        onChange={(e) => setEditData({ ...editData, guide_name: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
                                    <input
                                        type="text"
                                        value={editData.status}
                                        onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none"
                                    />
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
