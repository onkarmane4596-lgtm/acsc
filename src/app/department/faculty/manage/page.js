"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ManageFacultyPage() {
    const router = useRouter();
    const [faculty, setFaculty] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingFaculty, setEditingFaculty] = useState(null);
    const [editForm, setEditForm] = useState({
        name: "",
        designation: "",
        education: "",
    });
    const [newPhoto, setNewPhoto] = useState(null);
    const [newPhotoPreview, setNewPhotoPreview] = useState(null);
    const [newResume, setNewResume] = useState(null);

    useEffect(() => {
        fetchFaculty();
    }, []);

    const fetchFaculty = async () => {
        try {
            const res = await fetch("/api/admin/faculty/list");
            const data = await res.json();

            if (data.success) {
                setFaculty(data.faculty || []);
            } else {
                console.error("Error fetching faculty:", data.error);
            }
        } catch (error) {
            console.error("Error fetching faculty:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete the faculty member and all associated files",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/faculty/delete/${id}`, {
                    method: "DELETE"
                });

                const data = await res.json();

                if (res.ok) {
                    setFaculty(faculty.filter((f) => f.id !== id));

                    await Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Faculty member has been deleted",
                        confirmButtonColor: "#2563eb",
                        timer: 1500,
                        showConfirmButton: false,
                    });
                } else {
                    throw new Error(data.error || "Failed to delete");
                }
            } catch (error) {
                await Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: error.message || "Failed to delete faculty member",
                    confirmButtonColor: "#dc2626",
                });
            }
        }
    };

    const handleEdit = (member) => {
        setEditingFaculty(member.id);
        setEditForm({
            name: member.name,
            designation: member.designation,
            education: member.education,
        });
        setNewPhoto(null);
        setNewPhotoPreview(null);
        setNewResume(null);
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNewPhoto(file);
            setNewPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleResumeChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNewResume(file);
        }
    };

    const handleSaveEdit = async () => {
        try {
            const formData = new FormData();
            formData.append("name", editForm.name);
            formData.append("designation", editForm.designation);
            formData.append("education", editForm.education);

            if (newPhoto) {
                formData.append("photo", newPhoto);
            }
            if (newResume) {
                formData.append("resume", newResume);
            }

            const res = await fetch(`/api/admin/faculty/update/${editingFaculty}`, {
                method: "PUT",
                body: formData,
            });

            const data = await res.json();

            if (res.ok) {
                // Update local state
                setFaculty(
                    faculty.map((f) =>
                        f.id === editingFaculty
                            ? {
                                ...f,
                                name: editForm.name,
                                designation: editForm.designation,
                                education: editForm.education,
                                photo: data.photo || f.photo,
                                resume: data.resume || f.resume
                            }
                            : f
                    )
                );

                setEditingFaculty(null);
                setEditForm({ name: "", designation: "", education: "" });
                setNewPhoto(null);
                setNewPhotoPreview(null);
                setNewResume(null);

                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Faculty information has been updated",
                    confirmButtonColor: "#2563eb",
                    timer: 1500,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(data.error || "Failed to update");
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Failed to update faculty information",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    const handleReorder = async (id, direction) => {
        try {
            const res = await fetch(`/api/admin/faculty/reorder/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ direction }),
            });

            const data = await res.json();

            if (res.ok) {
                // Refresh faculty list
                fetchFaculty();
            } else {
                throw new Error(data.error || "Failed to reorder");
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Failed to reorder faculty",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-10 h-10 mr-3 text-blue-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                                />
                            </svg>
                            Manage Faculty
                        </h1>
                        <p className="text-gray-600 ml-13">View and manage all faculty members</p>
                    </div>
                    <button
                        onClick={() => router.push("/department/faculty/addFaculty")}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition shadow-lg flex items-center gap-2"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Faculty
                    </button>
                </div>

                {/* Faculty Count */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-4 bg-blue-100 rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="w-8 h-8 text-blue-600"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total Faculty Members</p>
                                <p className="text-3xl font-bold text-gray-800">{faculty.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Faculty List */}
                {faculty.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-16 h-16 mx-auto text-gray-400 mb-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                            />
                        </svg>
                        <p className="text-gray-500 text-lg mb-4">No faculty members added yet</p>
                        <button
                            onClick={() => router.push("/department/faculty/addFaculty")}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            Add Your First Faculty Member
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {faculty.map((member, index) => (
                            <div
                                key={member.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                            >
                                {editingFaculty === member.id ? (
                                    // Edit Mode
                                    <div className="p-6 space-y-4">
                                        <h3 className="text-lg font-bold text-gray-800 mb-4">Edit Faculty</h3>

                                        {/* Photo Update */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Update Photo (optional)</label>
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={newPhotoPreview || member.photo}
                                                    alt={member.name}
                                                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-300"
                                                />
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handlePhotoChange}
                                                    className="text-sm"
                                                />
                                            </div>
                                        </div>

                                        <input
                                            type="text"
                                            value={editForm.name}
                                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Name"
                                        />
                                        <input
                                            type="text"
                                            value={editForm.designation}
                                            onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })}
                                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Designation"
                                        />
                                        <textarea
                                            value={editForm.education}
                                            onChange={(e) => setEditForm({ ...editForm, education: e.target.value })}
                                            rows={3}
                                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Education"
                                        />

                                        {/* Resume Update */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Update Resume (optional)</label>
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                onChange={handleResumeChange}
                                                className="text-sm"
                                            />
                                            {newResume && <p className="text-xs text-green-600 mt-1">New resume selected: {newResume.name}</p>}
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleSaveEdit}
                                                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                                            >
                                                Save
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setEditingFaculty(null);
                                                    setEditForm({ name: "", designation: "", education: "" });
                                                    setNewPhoto(null);
                                                    setNewPhotoPreview(null);
                                                    setNewResume(null);
                                                }}
                                                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // View Mode
                                    <>
                                        {/* Photo Section */}
                                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 text-center relative">
                                            {/* Order Controls */}
                                            <div className="absolute top-2 right-2 flex flex-col gap-1">
                                                {index > 0 && (
                                                    <button
                                                        onClick={() => handleReorder(member.id, 'up')}
                                                        className="p-1 bg-white/80 rounded hover:bg-white transition"
                                                        title="Move Up"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-700">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                                                        </svg>
                                                    </button>
                                                )}
                                                {index < faculty.length - 1 && (
                                                    <button
                                                        onClick={() => handleReorder(member.id, 'down')}
                                                        className="p-1 bg-white/80 rounded hover:bg-white transition"
                                                        title="Move Down"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-700">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                            <img
                                                src={member.photo}
                                                alt={member.name}
                                                className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg object-cover"
                                            />
                                        </div>

                                        {/* Info Section */}
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                                            <p className="text-blue-600 font-semibold mb-3">{member.designation}</p>
                                            <div className="mb-4">
                                                <p className="text-sm font-semibold text-gray-600 mb-1">Education:</p>
                                                <p className="text-sm text-gray-700">{member.education}</p>
                                            </div>

                                            {/* Resume Link */}
                                            <div className="mb-4 pb-4 border-b border-gray-200">
                                                <a
                                                    href={member.resume}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth={1.5}
                                                        stroke="currentColor"
                                                        className="w-4 h-4"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                                        />
                                                    </svg>
                                                    View Resume
                                                </a>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(member)}
                                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold flex items-center justify-center gap-1"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth={1.5}
                                                        stroke="currentColor"
                                                        className="w-4 h-4"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                                                        />
                                                    </svg>
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(member.id)}
                                                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-semibold flex items-center justify-center gap-1"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth={1.5}
                                                        stroke="currentColor"
                                                        className="w-4 h-4"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                                        />
                                                    </svg>
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
