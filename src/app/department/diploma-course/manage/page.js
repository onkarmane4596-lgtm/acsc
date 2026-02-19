"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FiFilter, FiDownload, FiTrash2, FiAward, FiSearch, FiCalendar, FiEdit2, FiX, FiUploadCloud, FiCheckCircle, FiFileText } from "react-icons/fi";

export default function ManageDiplomaCoursePage() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterProgram, setFilterProgram] = useState("");
    const [filterSemester, setFilterSemester] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    // Edit modal states
    const [showEditModal, setShowEditModal] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [editProgramType, setEditProgramType] = useState("");
    const [editYear, setEditYear] = useState("");
    const [editSemester, setEditSemester] = useState("");
    const [editCourseName, setEditCourseName] = useState("");
    const [editFile, setEditFile] = useState(null);
    const [editLoading, setEditLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) {
                await Swal.fire({
                    icon: "error",
                    title: "Authentication Required",
                    text: "Please login first",
                    confirmButtonColor: "#0097B2",
                    customClass: { popup: "rounded-2xl" },
                });
                return;
            }

            const department = JSON.parse(deptData);
            const dept_id = department.dept_id;

            const res = await fetch(`/api/department/diploma-course/list?dept_id=${dept_id}`);
            const data = await res.json();

            if (res.ok) {
                setList(data);
            } else {
                throw new Error(data.error || "Failed to load diploma courses");
            }
        } catch (error) {
            console.error("Error loading diploma courses:", error);
            await Swal.fire({
                icon: "error",
                title: "Loading Failed",
                text: "Failed to load diploma course data",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleEdit = (item) => {
        setEditItem(item);
        setEditProgramType(item.program_type);
        setEditYear(item.year);
        setEditSemester(item.semester);
        setEditCourseName(item.course_name);
        setEditFile(null);
        setShowEditModal(true);
    };

    const handleEditFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            if (selectedFile.type !== "application/pdf") {
                Swal.fire({
                    icon: "error",
                    title: "Invalid File Type",
                    text: "Please upload a PDF file only",
                    confirmButtonColor: "#0097B2",
                    customClass: { popup: "rounded-2xl" },
                });
                return;
            }
            if (selectedFile.size > 10 * 1024 * 1024) {
                Swal.fire({
                    icon: "error",
                    title: "File Too Large",
                    text: "Maximum file size is 10MB",
                    confirmButtonColor: "#0097B2",
                    customClass: { popup: "rounded-2xl" },
                });
                return;
            }
            setEditFile(selectedFile);
        }
    };

    const getEditYearOptions = () => {
        if (editProgramType === "UG") {
            return ["I", "II", "III", "IV"];
        } else if (editProgramType === "PG") {
            return ["I", "II"];
        }
        return [];
    };

    const handleUpdateSubmit = async (e) => {
        e.preventDefault();

        if (!editProgramType || !editYear || !editSemester || !editCourseName) {
            await Swal.fire({
                icon: "warning",
                title: "Required Fields Missing",
                text: "Please fill all required fields",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
            return;
        }

        setEditLoading(true);

        try {
            const formData = new FormData();
            formData.append("id", editItem.id);
            formData.append("program_type", editProgramType);
            formData.append("year", editYear);
            formData.append("semester", editSemester);
            formData.append("course_name", editCourseName);
            if (editFile) {
                formData.append("file", editFile);
            }

            const res = await fetch("/api/department/diploma-course/update", {
                method: "PUT",
                body: formData,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to update diploma course");
            }

            await Swal.fire({
                icon: "success",
                title: "Updated!",
                text: "Diploma course updated successfully",
                timer: 1500,
                showConfirmButton: false,
                customClass: { popup: "rounded-2xl" },
            });

            setShowEditModal(false);
            loadData();
        } catch (error) {
            console.error("Error updating diploma course:", error);
            await Swal.fire({
                icon: "error",
                title: "Update Failed",
                text: error.message || "Failed to update diploma course",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
        } finally {
            setEditLoading(false);
        }
    };

    const handleDelete = async (id, courseName) => {
        const result = await Swal.fire({
            title: "Delete Diploma Course?",
            html: `<p class="text-gray-600">This will permanently delete <strong>${courseName}</strong></p>`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
            customClass: { popup: "rounded-2xl" },
        });

        if (!result.isConfirmed) return;

        try {
            const res = await fetch(`/api/department/diploma-course/delete?id=${id}`, {
                method: "DELETE",
            });

            if (res.ok) {
                await Swal.fire({
                    icon: "success",
                    title: "Deleted!",
                    text: "Diploma course has been deleted successfully",
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: { popup: "rounded-2xl" },
                });
                loadData();
            } else {
                throw new Error("Failed to delete");
            }
        } catch (error) {
            console.error("Error deleting diploma course:", error);
            await Swal.fire({
                icon: "error",
                title: "Deletion Failed",
                text: "Failed to delete diploma course",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
        }
    };

    const filteredList = list.filter((item) => {
        const matchesProgram = filterProgram ? item.program_type === filterProgram : true;
        const matchesSemester = filterSemester ? item.semester === filterSemester : true;
        const matchesSearch = searchQuery
            ? item.course_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.year.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.semester.toLowerCase().includes(searchQuery.toLowerCase())
            : true;
        return matchesProgram && matchesSemester && matchesSearch;
    });

    const stats = {
        total: list.length,
        ug: list.filter(item => item.program_type === "UG").length,
        pg: list.filter(item => item.program_type === "PG").length,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 p-6">
            <div className="max-w-7xl mx-auto">

                {/* Animated Header */}
                <div className="mb-8 text-center animate-fade-in">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl shadow-2xl mb-4 transform hover:scale-110 transition-transform duration-300">
                        <FiAward className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-5xl font-extrabold bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent mb-3">
                        Manage Diploma Courses
                    </h1>
                    <p className="text-gray-600 text-lg">View, filter, and manage all diploma course syllabi</p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"></div>
                        <div className="h-1 w-1 bg-cyan-500 rounded-full"></div>
                        <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                    <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl transform hover:scale-105 transition-transform duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-600 mb-1">Total Courses</p>
                                <p className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">{stats.total}</p>
                            </div>
                            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                                <FiAward className="w-8 h-8 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl transform hover:scale-105 transition-transform duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-600 mb-1">UG Programs</p>
                                <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">{stats.ug}</p>
                            </div>
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="text-2xl">🎓</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl transform hover:scale-105 transition-transform duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-600 mb-1">PG Programs</p>
                                <p className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">{stats.pg}</p>
                            </div>
                            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="text-2xl">🎯</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-6 border border-white/20">
                    <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2">
                            <FiFilter className="w-5 h-5 text-teal-600" />
                            <span className="text-sm font-bold text-gray-700">Filters:</span>
                        </div>

                        <select
                            value={filterProgram}
                            onChange={(e) => setFilterProgram(e.target.value)}
                            className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors bg-white"
                        >
                            <option value="">All Programs</option>
                            <option value="UG">🎓 UG (Under Graduate)</option>
                            <option value="PG">🎯 PG (Post Graduate)</option>
                        </select>

                        <select
                            value={filterSemester}
                            onChange={(e) => setFilterSemester(e.target.value)}
                            className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors bg-white"
                        >
                            <option value="">All Semesters</option>
                            <option value="I">Semester I</option>
                            <option value="II">Semester II</option>
                            <option value="III">Semester III</option>
                            <option value="IV">Semester IV</option>
                            <option value="V">Semester V</option>
                            <option value="VI">Semester VI</option>
                            <option value="VII">Semester VII</option>
                            <option value="VIII">Semester VIII</option>
                        </select>

                        <div className="flex-1 max-w-md relative">
                            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by course name, year, or semester..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors"
                            />
                        </div>

                        {(filterProgram || filterSemester || searchQuery) && (
                            <button
                                onClick={() => {
                                    setFilterProgram("");
                                    setFilterSemester("");
                                    setSearchQuery("");
                                }}
                                className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
                            >
                                Clear Filters
                            </button>
                        )}
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white">
                                    <th className="p-4 text-left font-bold">Program</th>
                                    <th className="p-4 text-left font-bold">Year</th>
                                    <th className="p-4 text-left font-bold">Semester</th>
                                    <th className="p-4 text-left font-bold">Course Name</th>
                                    <th className="p-4 text-left font-bold">PDF File</th>
                                    <th className="p-4 text-left font-bold">Uploaded On</th>
                                    <th className="p-4 text-left font-bold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="7" className="p-12 text-center">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="w-16 h-16 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin mb-4"></div>
                                                <p className="text-gray-600 font-semibold">Loading diploma courses...</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : filteredList.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="p-12 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mb-4">
                                                    <FiAward className="w-12 h-12 text-gray-400" />
                                                </div>
                                                <p className="text-xl font-bold text-gray-700 mb-2">No Diploma Courses Found</p>
                                                <p className="text-sm text-gray-500">
                                                    {filterProgram || searchQuery ? "Try adjusting your filters" : "Upload your first diploma course to get started"}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredList.map((item, index) => (
                                        <tr
                                            key={item.id}
                                            className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 transition-all duration-300 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                                                }`}
                                        >
                                            <td className="p-4">
                                                <span
                                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold shadow-md ${item.program_type === "UG"
                                                        ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                                                        : "bg-gradient-to-r from-teal-500 to-cyan-500 text-white"
                                                        }`}
                                                >
                                                    <span className="text-lg">{item.program_type === "UG" ? "🎓" : "🎯"}</span>
                                                    {item.program_type}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span className="font-bold text-gray-800">Year {item.year}</span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-bold ${item.semester === "I"
                                                    ? "bg-purple-100 text-purple-700"
                                                    : "bg-pink-100 text-pink-700"
                                                    }`}>
                                                    {item.semester === "I" ? "📅" : "📆"} Sem {item.semester}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span className="font-semibold text-gray-800">{item.course_name}</span>
                                            </td>
                                            <td className="p-4">
                                                <a
                                                    href={item.file_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                                                >
                                                    <FiDownload className="w-4 h-4" />
                                                    View PDF
                                                </a>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <FiCalendar className="w-4 h-4" />
                                                    <span className="text-sm">
                                                        {item.created_at
                                                            ? new Date(item.created_at).toLocaleDateString("en-IN", {
                                                                year: "numeric",
                                                                month: "short",
                                                                day: "numeric",
                                                            })
                                                            : "-"}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                                                    >
                                                        <FiEdit2 className="w-4 h-4" />
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(item.id, item.course_name)}
                                                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                                                    >
                                                        <FiTrash2 className="w-4 h-4" />
                                                        Delete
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

                {/* Footer Info */}
                {filteredList.length > 0 && (
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-bold text-teal-600">{filteredList.length}</span> of{" "}
                            <span className="font-bold text-teal-600">{list.length}</span> diploma courses
                        </p>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 overflow-y-auto">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 animate-modal-in max-h-[90vh] overflow-y-auto">
                        {/* Modal Header */}
                        <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white p-6 rounded-t-3xl flex items-center justify-between sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <FiEdit2 className="w-6 h-6" />
                                <h2 className="text-2xl font-bold">Edit Diploma Course</h2>
                            </div>
                            <button
                                onClick={() => setShowEditModal(false)}
                                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <form onSubmit={handleUpdateSubmit} className="p-6 space-y-6">
                            {/* Program Type */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">Program Type</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditProgramType("UG");
                                            setEditYear("");
                                        }}
                                        className={`relative p-4 rounded-xl border-2 transition-all ${editProgramType === "UG"
                                            ? "border-teal-500 bg-gradient-to-br from-teal-50 to-cyan-50 shadow-lg"
                                            : "border-gray-200 bg-white hover:border-teal-300"
                                            }`}
                                    >
                                        {editProgramType === "UG" && (
                                            <FiCheckCircle className="absolute top-2 right-2 w-5 h-5 text-teal-500" />
                                        )}
                                        <div className="text-3xl mb-1">🎓</div>
                                        <p className="font-bold text-gray-800">UG</p>
                                        <p className="text-xs text-gray-600">Under Graduate</p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditProgramType("PG");
                                            setEditYear("");
                                        }}
                                        className={`relative p-4 rounded-xl border-2 transition-all ${editProgramType === "PG"
                                            ? "border-cyan-500 bg-gradient-to-br from-cyan-50 to-blue-50 shadow-lg"
                                            : "border-gray-200 bg-white hover:border-cyan-300"
                                            }`}
                                    >
                                        {editProgramType === "PG" && (
                                            <FiCheckCircle className="absolute top-2 right-2 w-5 h-5 text-cyan-500" />
                                        )}
                                        <div className="text-3xl mb-1">🎯</div>
                                        <p className="font-bold text-gray-800">PG</p>
                                        <p className="text-xs text-gray-600">Post Graduate</p>
                                    </button>
                                </div>
                            </div>

                            {/* Year Selection */}
                            {editProgramType && (
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-3">Select Year</label>
                                    <div className={`grid ${editProgramType === "UG" ? "grid-cols-4" : "grid-cols-2"} gap-3`}>
                                        {getEditYearOptions().map((yearOption) => (
                                            <button
                                                key={yearOption}
                                                type="button"
                                                onClick={() => setEditYear(yearOption)}
                                                className={`p-3 rounded-xl border-2 font-bold transition-all ${editYear === yearOption
                                                    ? "border-teal-500 bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-lg"
                                                    : "border-gray-200 bg-white text-gray-700 hover:border-teal-300"
                                                    }`}
                                            >
                                                Year {yearOption}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Semester Selection */}
                            {editYear && (
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-3">Select Semester</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        {(() => {
                                            const getEditSemesterOptions = () => {
                                                if (editProgramType === "UG") {
                                                    switch (editYear) {
                                                        case "I": return ["I", "II"];
                                                        case "II": return ["III", "IV"];
                                                        case "III": return ["V", "VI"];
                                                        case "IV": return ["VII", "VIII"];
                                                        default: return [];
                                                    }
                                                } else if (editProgramType === "PG") {
                                                    switch (editYear) {
                                                        case "I": return ["I", "II"];
                                                        case "II": return ["III", "IV"];
                                                        default: return [];
                                                    }
                                                }
                                                return [];
                                            };

                                            return getEditSemesterOptions().map(sem => (
                                                <button
                                                    key={sem}
                                                    type="button"
                                                    onClick={() => setEditSemester(sem)}
                                                    className={`relative p-4 rounded-xl border-2 transition-all ${editSemester === sem
                                                        ? "border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg"
                                                        : "border-gray-200 bg-white hover:border-purple-300"
                                                        }`}
                                                >
                                                    {editSemester === sem && (
                                                        <FiCheckCircle className="absolute top-2 right-2 w-5 h-5 text-purple-500" />
                                                    )}
                                                    <div className="text-3xl mb-1">
                                                        {sem === "I" || sem === "III" || sem === "V" || sem === "VII" ? "📅" : "📆"}
                                                    </div>
                                                    <p className="font-bold text-gray-800">Semester {sem}</p>
                                                    <p className="text-xs text-gray-600">
                                                        {sem === "I" ? "First" :
                                                            sem === "II" ? "Second" :
                                                                sem === "III" ? "Third" :
                                                                    sem === "IV" ? "Fourth" :
                                                                        sem === "V" ? "Fifth" :
                                                                            sem === "VI" ? "Sixth" :
                                                                                sem === "VII" ? "Seventh" : "Eighth"} Semester
                                                    </p>
                                                </button>
                                            ));
                                        })()}
                                    </div>
                                </div>
                            )}

                            {/* Course Name */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">Course Name</label>
                                <input
                                    type="text"
                                    value={editCourseName}
                                    onChange={(e) => setEditCourseName(e.target.value)}
                                    placeholder="Enter course name"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors"
                                />
                            </div>

                            {/* File Upload (Optional) */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    Replace PDF File (Optional)
                                </label>
                                {editFile ? (
                                    <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditFile(null);
                                                const fileInput = document.getElementById("edit-pdf-upload");
                                                if (fileInput) fileInput.value = "";
                                            }}
                                            className="absolute top-2 right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
                                        >
                                            <FiX className="w-4 h-4" />
                                        </button>
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                                                <FiFileText className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">{editFile.name}</p>
                                                <p className="text-sm text-gray-600">{(editFile.size / 1024).toFixed(2)} KB</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-teal-400 transition-colors">
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={handleEditFileChange}
                                            className="hidden"
                                            id="edit-pdf-upload"
                                        />
                                        <label htmlFor="edit-pdf-upload" className="cursor-pointer block text-center">
                                            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-3">
                                                <FiUploadCloud className="w-8 h-8 text-white" />
                                            </div>
                                            <p className="text-sm font-semibold text-gray-700 mb-1">
                                                Click to upload new PDF
                                            </p>
                                            <p className="text-xs text-gray-500">Leave empty to keep current file</p>
                                        </label>
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="submit"
                                    disabled={editLoading}
                                    className="flex-1 py-3 bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white rounded-xl font-bold hover:shadow-lg transition-shadow disabled:opacity-50"
                                >
                                    {editLoading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Updating...
                                        </span>
                                    ) : (
                                        "Save Changes"
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    disabled={editLoading}
                                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-colors disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes modal-in {
                    from { opacity: 0; transform: scale(0.95) translateY(-20px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                .animate-modal-in {
                    animation: modal-in 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}
