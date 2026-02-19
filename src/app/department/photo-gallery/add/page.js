"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function AddPhotoPage() {
    const router = useRouter();
    const [selectedImages, setSelectedImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [captions, setCaptions] = useState({});
    const [uploading, setUploading] = useState(false);

    const handleImageSelect = (e) => {
        const files = Array.from(e.target.files);

        // Validate file types
        const validFiles = files.filter(file => {
            const isImage = file.type.startsWith('image/');
            if (!isImage) {
                Swal.fire({
                    icon: 'error',
                    title: 'Invalid File',
                    text: `${file.name} is not an image file`,
                    confirmButtonColor: '#dc2626',
                });
            }
            return isImage;
        });

        if (validFiles.length === 0) return;

        setSelectedImages(prev => [...prev, ...validFiles]);

        // Create previews
        validFiles.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviews(prev => [...prev, { file: file.name, url: reader.result }]);
            };
            reader.readAsDataURL(file);
        });
    };

    const handleRemoveImage = (index) => {
        setSelectedImages(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => prev.filter((_, i) => i !== index));
        setCaptions(prev => {
            const newCaptions = { ...prev };
            delete newCaptions[index];
            // Reindex captions
            const reindexed = {};
            Object.keys(newCaptions).forEach(key => {
                const numKey = parseInt(key);
                if (numKey > index) {
                    reindexed[numKey - 1] = newCaptions[key];
                } else {
                    reindexed[key] = newCaptions[key];
                }
            });
            return reindexed;
        });
    };

    const handleCaptionChange = (index, value) => {
        setCaptions(prev => ({ ...prev, [index]: value }));
    };

    const handleUpload = async () => {
        if (selectedImages.length === 0) {
            await Swal.fire({
                icon: 'warning',
                title: 'No Images Selected',
                text: 'Please select at least one image to upload',
                confirmButtonColor: '#f59e0b',
            });
            return;
        }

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

        setUploading(true);

        try {
            // Upload images one by one
            for (let i = 0; i < selectedImages.length; i++) {
                const formData = new FormData();
                formData.append('image', selectedImages[i]);
                formData.append('dept_id', dept_id);
                formData.append('caption', captions[i] || '');

                const res = await fetch('/api/admin/photo-gallery/add', {
                    method: 'POST',
                    body: formData,
                });

                const result = await res.json();

                if (!res.ok) {
                    throw new Error(result.error || `Failed to upload ${selectedImages[i].name}`);
                }
            }

            await Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: `${selectedImages.length} photo(s) uploaded successfully`,
                confirmButtonColor: '#10b981',
            });

            // Reset form
            setSelectedImages([]);
            setPreviews([]);
            setCaptions({});

            // Reset file input
            const fileInput = document.getElementById('photo-input');
            if (fileInput) fileInput.value = '';

        } catch (error) {
            console.error('Error uploading photos:', error);
            await Swal.fire({
                icon: 'error',
                title: 'Upload Failed',
                text: error.message || 'Failed to upload photos. Please try again.',
                confirmButtonColor: '#dc2626',
            });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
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
                        Add Photos to Gallery
                    </h1>
                    <p className="text-gray-600 ml-13">Upload photos to your department gallery</p>
                </div>

                {/* Upload Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Select Photos *
                        </label>
                        <div className="flex items-center gap-4">
                            <label
                                htmlFor="photo-input"
                                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition cursor-pointer shadow-lg flex items-center gap-2"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 4.5v15m7.5-7.5h-15"
                                    />
                                </svg>
                                Choose Photos
                            </label>
                            <input
                                id="photo-input"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageSelect}
                                className="hidden"
                            />
                            <span className="text-sm text-gray-600">
                                {selectedImages.length} photo(s) selected
                            </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            Supported formats: JPG, PNG, GIF, WebP. You can select multiple images at once.
                        </p>
                    </div>

                    {/* Preview Grid */}
                    {previews.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-800">Selected Photos</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {previews.map((preview, index) => (
                                    <div
                                        key={index}
                                        className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition"
                                    >
                                        {/* Image Preview */}
                                        <div className="relative aspect-video bg-gray-200">
                                            <img
                                                src={preview.url}
                                                alt={`Preview ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Remove Button */}
                                            <button
                                                onClick={() => handleRemoveImage(index)}
                                                className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition shadow-lg"
                                                title="Remove"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={2}
                                                    stroke="currentColor"
                                                    className="w-4 h-4"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* Caption Input */}
                                        <div className="p-4">
                                            <label className="block text-xs font-semibold text-gray-700 mb-2">
                                                Caption (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                value={captions[index] || ''}
                                                onChange={(e) => handleCaptionChange(index, e.target.value)}
                                                placeholder="Enter photo caption..."
                                                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Upload Button */}
                    {selectedImages.length > 0 && (
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleUpload}
                                disabled={uploading}
                                className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                            >
                                {uploading ? (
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
                                        Uploading {selectedImages.length} photo(s)...
                                    </span>
                                ) : (
                                    <span className="flex items-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.5}
                                            stroke="currentColor"
                                            className="w-5 h-5 mr-2"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                                            />
                                        </svg>
                                        Upload {selectedImages.length} Photo(s)
                                    </span>
                                )}
                            </button>
                        </div>
                    )}
                </div>

                {/* Info Card */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <div className="flex items-start gap-3">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                            />
                        </svg>
                        <div>
                            <h3 className="font-semibold text-blue-900 mb-2">Tips for uploading photos:</h3>
                            <ul className="text-sm text-blue-800 space-y-1">
                                <li>• Use high-quality images for better display</li>
                                <li>• Add descriptive captions to help viewers understand the context</li>
                                <li>• You can upload multiple photos at once</li>
                                <li>• Photos will be displayed in the order they are uploaded</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
