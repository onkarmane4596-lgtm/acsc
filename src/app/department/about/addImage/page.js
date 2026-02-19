"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddImagePage() {
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        if (files.length === 0) return;

        // Create preview URLs
        const newPreviews = files.map((file) => URL.createObjectURL(file));

        setImages([...images, ...files]);
        setPreviews([...previews, ...newPreviews]);
    };

    const removeImage = (index) => {
        const newImages = images.filter((_, i) => i !== index);
        const newPreviews = previews.filter((_, i) => i !== index);

        // Revoke the URL to free memory
        URL.revokeObjectURL(previews[index]);

        setImages(newImages);
        setPreviews(newPreviews);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Get department ID from localStorage
        const deptData = localStorage.getItem("department");
        if (!deptData) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please login first",
                confirmButtonColor: "#dc2626",
            });
            return;
        }

        const department = JSON.parse(deptData);
        const dept_id = department.dept_id;

        if (images.length === 0) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Please select at least one image",
                confirmButtonColor: "#dc2626",
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("dept_id", dept_id);

            images.forEach((image, index) => {
                formData.append(`images`, image);
            });

            const res = await fetch("/api/department/about/addImage", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (res.ok) {
                await Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: `${images.length} image(s) uploaded successfully`,
                    confirmButtonColor: "#2563eb",
                });

                // Reset form
                setImages([]);
                setPreviews([]);
            } else {
                await Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: data.error || "Failed to upload images",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to upload images. Please try again.",
                confirmButtonColor: "#dc2626",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    Add Images - About Department
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* File Upload */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Upload Images
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageChange}
                            className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                            You can select multiple images at once
                        </p>
                    </div>

                    {/* Image Previews */}
                    {previews.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-700 mb-3">
                                Selected Images ({previews.length})
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {previews.map((preview, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={preview}
                                            alt={`Preview ${index + 1}`}
                                            className="w-full h-48 object-cover rounded-lg border-2 border-gray-200"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-red-700"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={2}
                                                stroke="currentColor"
                                                className="w-5 h-5"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M6 18L18 6M6 6l12 12"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading || images.length === 0}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <svg
                                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        ></circle>
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        ></path>
                                    </svg>
                                    Uploading...
                                </span>
                            ) : (
                                `Upload ${images.length} Image(s)`
                            )}
                        </button>

                        {images.length > 0 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setImages([]);
                                    setPreviews([]);
                                }}
                                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                            >
                                Clear All
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
