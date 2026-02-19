"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ManageResearchPublicationsPage() {
    const router = useRouter();
    const [publications, setPublications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingPublication, setEditingPublication] = useState(null);
    const [editForm, setEditForm] = useState({
        title: "",
        journal: "",
        authors: "",
        year: "",
        linkType: "url",
        linkUrl: "",
    });
    const [editPdfFile, setEditPdfFile] = useState(null);

    useEffect(() => {
        fetchPublications();
    }, []);

    const fetchPublications = async () => {
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const department = JSON.parse(deptData);
            const dept_id = department.dept_id;

            const res = await fetch(`/api/department/research-publications/list?dept_id=${dept_id}`);
            const data = await res.json();

            if (Array.isArray(data)) {
                setPublications(data);
            } else {
                console.error("Error fetching publications:", data.error);
            }
        } catch (error) {
            console.error("Error fetching publications:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete this publication",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const deptData = localStorage.getItem("department");
                if (!deptData) return;
                const department = JSON.parse(deptData);
                const dept_id = department.dept_id;

                const res = await fetch(`/api/department/research-publications/delete/${id}?dept_id=${dept_id}`, {
                    method: "DELETE",
                });

                const data = await res.json();

                if (res.ok) {
                    setPublications(publications.filter((p) => p.id !== id));

                    await Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Publication has been deleted",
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
                    text: error.message || "Failed to delete publication",
                    confirmButtonColor: "#dc2626",
                });
            }
        }
    };

    const handleEdit = (pub) => {
        setEditingPublication(pub.id);
        setEditForm({
            title: pub.title,
            journal: pub.journal,
            authors: pub.authors,
            year: pub.year,
            linkType: pub.link_type,
            // Only set linkUrl if it's actually a URL type, otherwise empty
            linkUrl: pub.link_type === 'url' ? pub.link_value : '',
        });
        setEditPdfFile(null);
    };

    const handleEditFormChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    const handleEditLinkTypeChange = (type) => {
        setEditForm({ ...editForm, linkType: type });
        setEditPdfFile(null);
    };

    const handleEditPdfChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                Swal.fire({
                    icon: "error",
                    title: "Invalid File",
                    text: "Please upload a PDF file only",
                    confirmButtonColor: "#dc2626",
                });
                return;
            }
            setEditPdfFile(file);
        }
    };

    const handleSaveEdit = async () => {
        try {
            const formData = new FormData();
            formData.append("title", editForm.title);
            formData.append("journal", editForm.journal);
            formData.append("authors", editForm.authors);
            formData.append("year", editForm.year);
            formData.append("link_type", editForm.linkType);

            if (editForm.linkType === "url") {
                formData.append("link_url", editForm.linkUrl);
            } else {
                if (editPdfFile) {
                    formData.append("pdf", editPdfFile);
                }
            }

            const res = await fetch(`/api/admin/research-publications/update/${editingPublication}`, {
                method: "PUT",
                body: formData,
            });

            const data = await res.json();

            if (res.ok) {
                // Update the publication in the list
                setPublications(
                    publications.map((p) =>
                        p.id === editingPublication
                            ? {
                                ...p,
                                title: editForm.title,
                                journal: editForm.journal,
                                authors: editForm.authors,
                                year: editForm.year,
                                link_type: editForm.linkType,
                                link_value: data.link_value || editForm.linkUrl,
                            }
                            : p
                    )
                );

                setEditingPublication(null);
                setEditForm({ title: "", journal: "", authors: "", year: "", linkType: "url", linkUrl: "" });
                setEditPdfFile(null);

                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Publication has been updated",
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
                text: error.message || "Failed to update publication",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    const handleCancelEdit = () => {
        setEditingPublication(null);
        setEditForm({ title: "", journal: "", authors: "", year: "", linkType: "url", linkUrl: "" });
        setEditPdfFile(null);
    };

    const handleReorder = async (id, direction) => {
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const department = JSON.parse(deptData);
            const dept_id = department.dept_id;

            const res = await fetch(`/api/department/research-publications/reorder/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ direction, dept_id }),
            });

            const data = await res.json();

            if (res.ok) {
                fetchPublications();
            } else {
                throw new Error(data.error || "Failed to reorder");
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Failed to reorder publication",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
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
                                className="w-10 h-10 mr-3 text-indigo-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                                />
                            </svg>
                            Research-Project & Publication
                        </h1>
                        <p className="text-gray-600 ml-13">Manage all research publications</p>
                    </div>
                    <button
                        onClick={() => router.push("/department/research-publications/add")}
                        className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg flex items-center gap-2"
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
                        Add Publication
                    </button>
                </div>

                {/* Publications Count */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-indigo-100 rounded-lg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-8 h-8 text-indigo-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Publications</p>
                            <p className="text-3xl font-bold text-gray-800">{publications.length}</p>
                        </div>
                    </div>
                </div>

                {/* Publications Table */}
                {publications.length === 0 ? (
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
                                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                            />
                        </svg>
                        <p className="text-gray-500 text-lg mb-4">No publications added yet</p>
                        <button
                            onClick={() => router.push("/department/research-publications/add")}
                            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
                        >
                            Add Your First Publication
                        </button>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Sr.No</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Title</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Journal</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Authors</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Year</th>
                                        <th className="px-6 py-4 text-center text-sm font-semibold">Link</th>
                                        <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {publications.map((pub, index) => (
                                        <tr key={pub.id} className="hover:bg-gray-50 transition">
                                            {editingPublication === pub.id ? (
                                                // Edit Mode
                                                <>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                                    <td className="px-6 py-4">
                                                        <textarea
                                                            name="title"
                                                            value={editForm.title}
                                                            onChange={handleEditFormChange}
                                                            rows={3}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="text"
                                                            name="journal"
                                                            value={editForm.journal}
                                                            onChange={handleEditFormChange}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <textarea
                                                            name="authors"
                                                            value={editForm.authors}
                                                            onChange={handleEditFormChange}
                                                            rows={2}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="number"
                                                            name="year"
                                                            value={editForm.year}
                                                            onChange={handleEditFormChange}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="space-y-2">
                                                            {/* Link Type Toggle */}
                                                            <div className="flex gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleEditLinkTypeChange("url")}
                                                                    className={`flex-1 px-2 py-1 rounded text-xs font-semibold transition ${editForm.linkType === "url"
                                                                        ? "bg-indigo-600 text-white"
                                                                        : "bg-gray-200 text-gray-700"
                                                                        }`}
                                                                >
                                                                    URL
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleEditLinkTypeChange("pdf")}
                                                                    className={`flex-1 px-2 py-1 rounded text-xs font-semibold transition ${editForm.linkType === "pdf"
                                                                        ? "bg-indigo-600 text-white"
                                                                        : "bg-gray-200 text-gray-700"
                                                                        }`}
                                                                >
                                                                    PDF
                                                                </button>
                                                            </div>
                                                            {/* URL or PDF Input */}
                                                            {editForm.linkType === "url" ? (
                                                                <input
                                                                    type="url"
                                                                    name="linkUrl"
                                                                    value={editForm.linkUrl}
                                                                    onChange={handleEditFormChange}
                                                                    placeholder="Enter URL"
                                                                    className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                                />
                                                            ) : (
                                                                <div>
                                                                    <input
                                                                        type="file"
                                                                        accept=".pdf"
                                                                        onChange={handleEditPdfChange}
                                                                        className="w-full text-xs"
                                                                    />
                                                                    {editPdfFile && (
                                                                        <p className="text-xs text-green-600 mt-1">
                                                                            New: {editPdfFile.name}
                                                                        </p>
                                                                    )}
                                                                    {!editPdfFile && pub.link_type === 'pdf' && (
                                                                        <p className="text-xs text-gray-500 mt-1">
                                                                            Current PDF kept
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex flex-col gap-2">
                                                            <button
                                                                onClick={handleSaveEdit}
                                                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm"
                                                            >
                                                                Save
                                                            </button>
                                                            <button
                                                                onClick={handleCancelEdit}
                                                                className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition text-sm"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            ) : (
                                                // View Mode
                                                <>
                                                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{index + 1}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-800">{pub.title}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-700">{pub.journal}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-700">{pub.authors}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{pub.year}</td>
                                                    <td className="px-6 py-4 text-center">
                                                        <a
                                                            href={pub.link_value}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-sm font-semibold"
                                                        >
                                                            {pub.link_type === 'pdf' ? (
                                                                <>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                                                    </svg>
                                                                    PDF
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                                                                    </svg>
                                                                    View
                                                                </>
                                                            )}
                                                        </a>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex gap-2 justify-center items-center">
                                                            {/* Order Controls */}
                                                            <div className="flex flex-col gap-1">
                                                                {index > 0 && (
                                                                    <button
                                                                        onClick={() => handleReorder(pub.id, 'up')}
                                                                        className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                                                        title="Move Up"
                                                                    >
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                                                                        </svg>
                                                                    </button>
                                                                )}
                                                                {index < publications.length - 1 && (
                                                                    <button
                                                                        onClick={() => handleReorder(pub.id, 'down')}
                                                                        className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                                                        title="Move Down"
                                                                    >
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                                        </svg>
                                                                    </button>
                                                                )}
                                                            </div>
                                                            {/* Edit/Delete Buttons */}
                                                            <button
                                                                onClick={() => handleEdit(pub)}
                                                                className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition text-sm"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(pub.id)}
                                                                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
