"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ManageIndustrialAdvisoryPage() {
    const router = useRouter();
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingMember, setEditingMember] = useState(null);
    const [editForm, setEditForm] = useState({
        name: "",
        organization: "",
        designation: "",
    });

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const department = JSON.parse(deptData);
            const dept_id = department.dept_id;

            const res = await fetch(`/api/department/industrial-advisory/list?dept_id=${dept_id}`);
            const data = await res.json();

            if (Array.isArray(data)) {
                setMembers(data);
            } else {
                console.error("Error fetching members:", data.error);
            }
        } catch (error) {
            console.error("Error fetching members:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete this member",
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

                const res = await fetch(`/api/department/industrial-advisory/delete/${id}?dept_id=${dept_id}`, {
                    method: "DELETE",
                });

                const data = await res.json();

                if (res.ok) {
                    setMembers(members.filter((m) => m.id !== id));

                    await Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Member has been deleted",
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
                    text: error.message || "Failed to delete member",
                    confirmButtonColor: "#dc2626",
                });
            }
        }
    };

    const handleEdit = (member) => {
        setEditingMember(member.id);
        setEditForm({
            name: member.name,
            organization: member.organization,
            designation: member.designation,
        });
    };

    const handleSaveEdit = async () => {
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const department = JSON.parse(deptData);
            const dept_id = department.dept_id;

            const res = await fetch(`/api/department/industrial-advisory/update/${editingMember}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...editForm, dept_id }),
            });

            const data = await res.json();

            if (res.ok) {
                setMembers(
                    members.map((m) =>
                        m.id === editingMember
                            ? { ...m, ...editForm }
                            : m
                    )
                );

                setEditingMember(null);
                setEditForm({ name: "", organization: "", designation: "" });

                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Member information has been updated",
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
                text: error.message || "Failed to update member information",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    const handleReorder = async (id, direction) => {
        try {
            const deptData = localStorage.getItem("department");
            if (!deptData) return;
            const department = JSON.parse(deptData);
            const dept_id = department.dept_id;

            const res = await fetch(`/api/department/industrial-advisory/reorder/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ direction, dept_id }),
            });

            const data = await res.json();

            if (res.ok) {
                fetchMembers();
            } else {
                throw new Error(data.error || "Failed to reorder");
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Failed to reorder member",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-6">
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
                                className="w-10 h-10 mr-3 text-purple-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z"
                                />
                            </svg>
                            Industrial Advisory Committee
                        </h1>
                        <p className="text-gray-600 ml-13">Manage all committee members</p>
                    </div>
                    <button
                        onClick={() => router.push("/department/industrial-advisory/add")}
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition shadow-lg flex items-center gap-2"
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
                        Add Member
                    </button>
                </div>

                {/* Members Count */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-purple-100 rounded-lg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-8 h-8 text-purple-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Committee Members</p>
                            <p className="text-3xl font-bold text-gray-800">{members.length}</p>
                        </div>
                    </div>
                </div>

                {/* Members Table */}
                {members.length === 0 ? (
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
                                d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z"
                            />
                        </svg>
                        <p className="text-gray-500 text-lg mb-4">No committee members added yet</p>
                        <button
                            onClick={() => router.push("/department/industrial-advisory/add")}
                            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
                        >
                            Add Your First Member
                        </button>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Sr. No.</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Organization</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Designation</th>
                                        <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {members.map((member, index) => (
                                        <tr key={member.id} className="hover:bg-gray-50 transition">
                                            {editingMember === member.id ? (
                                                // Edit Mode
                                                <>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="text"
                                                            value={editForm.name}
                                                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <textarea
                                                            value={editForm.organization}
                                                            onChange={(e) => setEditForm({ ...editForm, organization: e.target.value })}
                                                            rows={2}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="text"
                                                            value={editForm.designation}
                                                            onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })}
                                                            className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex gap-2 justify-center">
                                                            <button
                                                                onClick={handleSaveEdit}
                                                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm"
                                                            >
                                                                Save
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    setEditingMember(null);
                                                                    setEditForm({ name: "", organization: "", designation: "" });
                                                                }}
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
                                                    <td className="px-6 py-4 text-sm text-gray-800 font-medium">{member.name}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-700">{member.organization}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-700">{member.designation}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex gap-2 justify-center items-center">
                                                            {/* Order Controls */}
                                                            <div className="flex flex-col gap-1">
                                                                {index > 0 && (
                                                                    <button
                                                                        onClick={() => handleReorder(member.id, 'up')}
                                                                        className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                                                        title="Move Up"
                                                                    >
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                                                                        </svg>
                                                                    </button>
                                                                )}
                                                                {index < members.length - 1 && (
                                                                    <button
                                                                        onClick={() => handleReorder(member.id, 'down')}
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
                                                                onClick={() => handleEdit(member)}
                                                                className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 transition text-sm"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(member.id)}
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
