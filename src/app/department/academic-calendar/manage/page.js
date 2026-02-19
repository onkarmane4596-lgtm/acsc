"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FiCalendar, FiTrash2, FiEdit2, FiX, FiCheckCircle, FiUploadCloud, FiFileText } from "react-icons/fi";

export default function ManageAcademicCalendarPage() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);

    // Edit State
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editId, setEditId] = useState(null);
    const [editYear, setEditYear] = useState("");
    const [yearOptions, setYearOptions] = useState([]);
    const [editCalendarFile, setEditCalendarFile] = useState(null);
    const [editTimetableFile, setEditTimetableFile] = useState(null);

    const loadData = async () => {
        setLoading(true);
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const { dept_id } = JSON.parse(deptData);

            const res = await fetch(`/api/department/academic-calendar/list?dept_id=${dept_id}`);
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

        // Generate Year Options
        const currentYear = new Date().getFullYear();
        const options = [];
        for (let i = 3; i >= 1; i--) options.push(`${currentYear - i}-${currentYear - i + 1}`);
        options.push(`${currentYear}-${currentYear + 1}`);
        for (let i = 1; i <= 3; i++) options.push(`${currentYear + i}-${currentYear + i + 1}`);
        setYearOptions(options);

    }, []);

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Delete Record?",
            text: "This will delete both files permanently.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            confirmButtonText: "Yes, delete it!",
            customClass: { popup: "rounded-2xl" }
        });

        if (!result.isConfirmed) return;

        try {
            const res = await fetch(`/api/department/academic-calendar/delete?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Record has been deleted.",
                    icon: "success",
                    confirmButtonColor: "#0097B2",
                    customClass: { popup: "rounded-2xl" }
                });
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
        setEditYear(item.year);
        setEditCalendarFile(null);
        setEditTimetableFile(null);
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
            formData.append("year", editYear);
            if (editCalendarFile) formData.append("calendar_file", editCalendarFile);
            if (editTimetableFile) formData.append("timetable_file", editTimetableFile);

            const res = await fetch("/api/department/academic-calendar/update", {
                method: "PUT",
                body: formData
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            Swal.fire({
                title: "Updated!",
                text: "Changes saved successfully.",
                icon: "success",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" }
            });

            setIsEditOpen(false);
            loadData();

        } catch (error) {
            Swal.fire({
                title: "Update Failed",
                text: error.message,
                icon: "error",
                confirmButtonColor: "#dc2626",
                customClass: { popup: "rounded-2xl" }
            });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#234E70] to-[#0097B2] mb-2 uppercase tracking-wide">
                        Academic Calendar & Time Table
                    </h1>
                    <p className="text-gray-500 font-medium">Manage yearly schedules and documents</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                    <table className="w-full">
                        <thead className="bg-[#0097B2] text-white">
                            <tr>
                                <th className="p-5 text-left font-bold text-sm tracking-wide uppercase w-20">Sr. No.</th>
                                <th className="p-5 text-left font-bold text-sm tracking-wide uppercase w-40">Year</th>
                                <th className="p-5 text-left font-bold text-sm tracking-wide uppercase">Title</th>
                                <th className="p-5 text-center font-bold text-sm tracking-wide uppercase w-40">View Details</th>
                                <th className="p-5 text-center font-bold text-sm tracking-wide uppercase w-32">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr><td colSpan="5" className="p-10 text-center text-gray-500 animate-pulse">Loading records...</td></tr>
                            ) : list.length === 0 ? (
                                <tr><td colSpan="5" className="p-10 text-center text-gray-500">No records found. Please add new entries.</td></tr>
                            ) : (
                                list.map((item, index) => (
                                    <tr key={item.id} className="hover:bg-cyan-50/30 transition-colors group">
                                        <td className="p-5 text-gray-600 font-bold align-top pt-6">{index + 1}</td>
                                        <td className="p-5 align-top pt-6">
                                            <span className="px-3 py-1 bg-cyan-100 text-[#0097B2] rounded-full font-bold text-sm shadow-sm md:whitespace-nowrap">
                                                {item.year}
                                            </span>
                                        </td>
                                        <td className="p-5 align-top">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3 py-1">
                                                    <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-600">
                                                        <FiCalendar />
                                                    </div>
                                                    <span className="text-gray-800 font-semibold">Academic Calendar</span>
                                                </div>
                                                <div className="border-t border-dashed border-gray-200"></div>
                                                <div className="flex items-center gap-3 py-1">
                                                    <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                                                        <FiCalendar />
                                                    </div>
                                                    <span className="text-gray-800 font-semibold">Time-Table</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-5 align-top">
                                            <div className="space-y-4 text-center">
                                                <div className="py-2">
                                                    {item.academic_calendar_url ? (
                                                        <a href={item.academic_calendar_url} target="_blank" className="text-[#0097B2] font-bold hover:underline hover:text-[#234E70] transition-colors text-sm">View PDF</a>
                                                    ) : (
                                                        <span className="text-gray-400 text-xs italic">Not Uploaded</span>
                                                    )}
                                                </div>
                                                <div className="border-t border-dashed border-gray-200"></div>
                                                <div className="py-2">
                                                    {item.time_table_url ? (
                                                        <a href={item.time_table_url} target="_blank" className="text-[#0097B2] font-bold hover:underline hover:text-[#234E70] transition-colors text-sm">View PDF</a>
                                                    ) : (
                                                        <span className="text-gray-400 text-xs italic">Not Uploaded</span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-5 align-top text-center pt-6">
                                            <div className="flex flex-col gap-2">
                                                <button
                                                    onClick={() => handleEditClick(item)}
                                                    className="flex items-center justify-center gap-2 px-3 py-2 bg-white border-2 border-[#0097B2] text-[#0097B2] rounded-xl hover:bg-[#0097B2] hover:text-white transition-all shadow-sm font-semibold text-sm"
                                                >
                                                    <FiEdit2 /> Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="flex items-center justify-center gap-2 px-3 py-2 bg-white border-2 border-red-500 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm font-semibold text-sm"
                                                >
                                                    <FiTrash2 /> Delete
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
                                <FiEdit2 /> Edit Record
                            </h2>
                            <button
                                onClick={() => setIsEditOpen(false)}
                                className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                            >
                                <FiX className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 md:p-8">
                            <form onSubmit={handleEditSubmit} className="space-y-6">
                                {/* Year */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Academic Year</label>
                                    <select
                                        value={editYear}
                                        onChange={(e) => setEditYear(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none bg-gray-50"
                                    >
                                        {yearOptions.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Calendar File */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Update Academic Calendar (Optional)</label>
                                    <div className="flex items-center gap-3">
                                        <label className="cursor-pointer flex-1">
                                            <div className="px-4 py-3 border border-gray-300 rounded-xl text-center hover:bg-gray-50 text-gray-600 text-sm flex items-center justify-center gap-2 transition-colors">
                                                <FiUploadCloud className="text-[#0097B2]" />
                                                {editCalendarFile ? editCalendarFile.name : "Choose new PDF..."}
                                            </div>
                                            <input type="file" accept=".pdf" className="hidden" onChange={(e) => setEditCalendarFile(e.target.files[0])} />
                                        </label>
                                        {editCalendarFile && (
                                            <button type="button" onClick={() => setEditCalendarFile(null)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><FiX /></button>
                                        )}
                                    </div>
                                </div>

                                {/* Timetable File */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Update Time Table (Optional)</label>
                                    <div className="flex items-center gap-3">
                                        <label className="cursor-pointer flex-1">
                                            <div className="px-4 py-3 border border-gray-300 rounded-xl text-center hover:bg-gray-50 text-gray-600 text-sm flex items-center justify-center gap-2 transition-colors">
                                                <FiUploadCloud className="text-purple-500" />
                                                {editTimetableFile ? editTimetableFile.name : "Choose new PDF..."}
                                            </div>
                                            <input type="file" accept=".pdf" className="hidden" onChange={(e) => setEditTimetableFile(e.target.files[0])} />
                                        </label>
                                        {editTimetableFile && (
                                            <button type="button" onClick={() => setEditTimetableFile(null)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><FiX /></button>
                                        )}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                                >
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
