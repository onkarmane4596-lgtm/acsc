"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ManageDepartmentsPage() {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visiblePasswords, setVisiblePasswords] = useState({});
    const [searchTerm, setSearchTerm] = useState("");
    const [editForm, setEditForm] = useState({
        dept_id: "",
        depart_name: "",
        user_name: "",
        password: "",
    });
    const [showEditModal, setShowEditModal] = useState(false);

    // Fetch departments
    const fetchDepartments = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/admin/departments/manage");
            const data = await res.json();
            setDepartments(data);
        } catch (error) {
            console.error("Failed to fetch departments:", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to load departments",
                confirmButtonColor: "#dc2626",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    // Toggle password visibility
    const togglePasswordVisibility = (deptId) => {
        setVisiblePasswords((prev) => ({
            ...prev,
            [deptId]: !prev[deptId],
        }));
    };

    // Handle edit button click
    const handleEdit = (dept) => {
        setEditForm({
            dept_id: dept.dept_id,
            depart_name: dept.depart_name,
            user_name: dept.user_name,
            password: "",
        });
        setShowEditModal(true);
    };

    // Handle edit form submit
    const handleEditSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("/api/admin/departments/update", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    dept_id: editForm.dept_id,
                    user_name: editForm.user_name,
                    password: editForm.password,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Department updated successfully",
                    confirmButtonColor: "#2563eb",
                });
                setShowEditModal(false);
                fetchDepartments();
            } else {
                await Swal.fire({
                    icon: "error",
                    title: "Update Failed",
                    text: data.error || "Failed to update department",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Something went wrong",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    // Handle delete button click
    const handleDelete = async (dept) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            html: `Do you want to remove registration for<br/><strong>${dept.depart_name}</strong>?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch("/api/admin/departments/delete", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ dept_id: dept.dept_id }),
                });

                const data = await res.json();

                if (res.ok) {
                    await Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Department registration removed successfully",
                        confirmButtonColor: "#2563eb",
                    });
                    fetchDepartments();
                } else {
                    await Swal.fire({
                        icon: "error",
                        title: "Delete Failed",
                        text: data.error || "Failed to delete department",
                        confirmButtonColor: "#dc2626",
                    });
                }
            } catch (error) {
                await Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Something went wrong",
                    confirmButtonColor: "#dc2626",
                });
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Manage Departments
                    </h1>
                    <Link
                        href="/admin/departments/add"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        + Add New Department
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="mb-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search by department name or username..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-3 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5 absolute left-3 top-3.5 text-gray-400"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                            />
                        </svg>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow overflow-hidden">
                    {loading ? (
                        <div className="p-8 text-center text-gray-500">
                            Loading departments...
                        </div>
                    ) : (() => {
                        // Filter departments based on search term
                        const filteredDepartments = departments.filter((dept) =>
                            dept.depart_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            dept.user_name.toLowerCase().includes(searchTerm.toLowerCase())
                        );

                        return filteredDepartments.length === 0 ? (
                            <div className="p-8 text-center text-gray-500">
                                {searchTerm
                                    ? `No departments found matching "${searchTerm}"`
                                    : "No registered departments found"}
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-100 border-b">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                                Department Name
                                            </th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                                Username
                                            </th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                                Password
                                            </th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                                                Created Date
                                            </th>
                                            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {filteredDepartments.map((dept) => (
                                            <tr key={dept.dept_id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm text-gray-800 font-medium">
                                                    {dept.depart_name}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {dept.user_name}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {dept.password ? (
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-mono text-xs">
                                                                {visiblePasswords[dept.dept_id]
                                                                    ? "12345678"
                                                                    : "••••••••"}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => togglePasswordVisibility(dept.dept_id)}
                                                                className="text-gray-500 hover:text-blue-600 transition focus:outline-none"
                                                                title={visiblePasswords[dept.dept_id] ? "Hide password" : "Show password"}
                                                            >
                                                                {visiblePasswords[dept.dept_id] ? (
                                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                                                    </svg>
                                                                ) : (
                                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                    </svg>
                                                                )}
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400 text-xs">Not set</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {dept.created_date
                                                        ? new Date(dept.created_date).toLocaleDateString(
                                                            "en-IN",
                                                            {
                                                                year: "numeric",
                                                                month: "short",
                                                                day: "numeric",
                                                            }
                                                        )
                                                        : "-"}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button
                                                        onClick={() => handleEdit(dept)}
                                                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 mr-2"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(dept)}
                                                        className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        );
                    })()}
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
                        <div className="p-6">
                            <h2 className="text-2xl font-bold mb-4">Edit Department</h2>
                            <form onSubmit={handleEditSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-1 text-gray-700">
                                        Department Name
                                    </label>
                                    <input
                                        type="text"
                                        value={editForm.depart_name}
                                        disabled
                                        className="w-full p-3 rounded border bg-gray-100 text-gray-600"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1 text-gray-700">
                                        Username (Email)
                                    </label>
                                    <input
                                        type="email"
                                        value={editForm.user_name}
                                        onChange={(e) =>
                                            setEditForm({ ...editForm, user_name: e.target.value })
                                        }
                                        required
                                        className="w-full p-3 rounded border bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1 text-gray-700">
                                        New Password (Optional)
                                    </label>
                                    <input
                                        type="password"
                                        value={editForm.password}
                                        onChange={(e) =>
                                            setEditForm({ ...editForm, password: e.target.value })
                                        }
                                        placeholder="Leave blank to keep current password"
                                        className="w-full p-3 rounded border bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Only fill this if you want to change the password
                                    </p>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="submit"
                                        className="flex-1 py-3 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700"
                                    >
                                        Update
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowEditModal(false)}
                                        className="flex-1 py-3 bg-gray-300 text-gray-700 rounded font-semibold hover:bg-gray-400"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
