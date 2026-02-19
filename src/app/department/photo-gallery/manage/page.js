"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ManagePhotosPage() {
    const router = useRouter();
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingPhoto, setEditingPhoto] = useState(null);
    const [editCaption, setEditCaption] = useState("");

    useEffect(() => {
        fetchPhotos();
    }, []);

    const fetchPhotos = async () => {
        try {
            const res = await fetch("/api/admin/photo-gallery/list");
            const data = await res.json();

            if (data.success) {
                setPhotos(data.photos || []);
            }
        } catch (error) {
            console.error("Error fetching photos:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, imagePath) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete this photo",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/admin/photo-gallery/delete/${id}`, {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ image_path: imagePath }),
                });

                const data = await res.json();

                if (res.ok) {
                    setPhotos(photos.filter((p) => p.id !== id));

                    await Swal.fire({
                        icon: "success",
                        title: "Deleted!",
                        text: "Photo has been deleted",
                        confirmButtonColor: "#10b981",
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
                    text: error.message || "Failed to delete photo",
                    confirmButtonColor: "#dc2626",
                });
            }
        }
    };

    const handleEdit = (photo) => {
        setEditingPhoto(photo.id);
        setEditCaption(photo.caption || "");
    };

    const handleSaveEdit = async () => {
        try {
            const res = await fetch(`/api/admin/photo-gallery/update/${editingPhoto}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ caption: editCaption }),
            });

            const data = await res.json();

            if (res.ok) {
                setPhotos(
                    photos.map((p) =>
                        p.id === editingPhoto ? { ...p, caption: editCaption } : p
                    )
                );

                setEditingPhoto(null);
                setEditCaption("");

                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Caption has been updated",
                    confirmButtonColor: "#10b981",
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
                text: error.message || "Failed to update caption",
                confirmButtonColor: "#dc2626",
            });
        }
    };

    const handleCancelEdit = () => {
        setEditingPhoto(null);
        setEditCaption("");
    };

    const handleReorder = async (id, direction) => {
        try {
            const res = await fetch(`/api/admin/photo-gallery/reorder/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ direction }),
            });

            const data = await res.json();

            if (res.ok) {
                fetchPhotos();
            } else {
                throw new Error(data.error || "Failed to reorder");
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message || "Failed to reorder photo",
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
                                    d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                />
                            </svg>
                            Manage Photo Gallery
                        </h1>
                        <p className="text-gray-600 ml-13">View and manage all gallery photos</p>
                    </div>
                    <button
                        onClick={() => router.push("/department/photo-gallery/add")}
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
                        Add Photos
                    </button>
                </div>

                {/* Count Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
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
                                    d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Photos</p>
                            <p className="text-3xl font-bold text-gray-800">{photos.length}</p>
                        </div>
                    </div>
                </div>

                {/* Photos Grid */}
                {photos.length === 0 ? (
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
                                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            />
                        </svg>
                        <p className="text-gray-500 text-lg mb-4">No photos in gallery yet</p>
                        <button
                            onClick={() => router.push("/department/photo-gallery/add")}
                            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                        >
                            Add Your First Photo
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {photos.map((photo, index) => (
                            <div
                                key={photo.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
                            >
                                {/* Image */}
                                <div className="relative aspect-video bg-gray-200">
                                    <img
                                        src={photo.image_path}
                                        alt={photo.caption || `Photo ${index + 1}`}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.src = "/placeholder-image.png";
                                        }}
                                    />

                                    {/* Reorder Buttons */}
                                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                                        {index > 0 && (
                                            <button
                                                onClick={() => handleReorder(photo.id, 'up')}
                                                className="p-2 bg-white/90 rounded-full hover:bg-white transition shadow-lg"
                                                title="Move Up"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                                                </svg>
                                            </button>
                                        )}
                                        {index < photos.length - 1 && (
                                            <button
                                                onClick={() => handleReorder(photo.id, 'down')}
                                                className="p-2 bg-white/90 rounded-full hover:bg-white transition shadow-lg"
                                                title="Move Down"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Caption and Actions */}
                                <div className="p-4">
                                    {editingPhoto === photo.id ? (
                                        // Edit Mode
                                        <div className="space-y-3">
                                            <textarea
                                                value={editCaption}
                                                onChange={(e) => setEditCaption(e.target.value)}
                                                placeholder="Enter caption..."
                                                rows={2}
                                                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={handleSaveEdit}
                                                    className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-semibold"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={handleCancelEdit}
                                                    className="flex-1 px-3 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition text-sm font-semibold"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        // View Mode
                                        <>
                                            <p className="text-sm text-gray-700 mb-3 min-h-[40px]">
                                                {photo.caption || <span className="text-gray-400 italic">No caption</span>}
                                            </p>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(photo)}
                                                    className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
                                                >
                                                    Edit Caption
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(photo.id, photo.image_path)}
                                                    className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-semibold"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
