"use client";

import { useState, useEffect, useCallback } from "react";
import {
    FiFolder,
    FiFile,
    FiPlus,
    FiUpload,
    FiTrash2,
    FiCopy,
    FiChevronRight,
    FiHome,
    FiRefreshCw,
    FiCheck,
    FiX,
    FiFileText,
    FiImage,
    FiArrowLeft,
    FiEye
} from "react-icons/fi";

export default function FileManager() {
    const [files, setFiles] = useState([]);
    const [currentPath, setCurrentPath] = useState("");
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [showNewFolderModal, setShowNewFolderModal] = useState(false);
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [previewItem, setPreviewItem] = useState(null);
    const [newFolderName, setNewFolderName] = useState("");
    const [copySuccess, setCopySuccess] = useState(null);

    const fetchFiles = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/admin/file-manager/list?path=${encodeURIComponent(currentPath)}`);
            const result = await res.json();
            if (result.success) {
                setFiles(result.data);
            }
        } catch (error) {
            console.error("Error fetching files:", error);
        } finally {
            setLoading(false);
        }
    }, [currentPath]);

    useEffect(() => {
        fetchFiles();
    }, [fetchFiles]);

    const handleBack = () => {
        const parts = currentPath.split("/").filter(p => p);
        if (parts.length > 0) {
            parts.pop();
            setCurrentPath(parts.join("/"));
        }
    };

    const handleCreateFolder = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/admin/file-manager/create-folder", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ folderName: newFolderName, parentPath: currentPath })
            });
            const result = await res.json();
            if (result.success) {
                setNewFolderName("");
                setShowNewFolderModal(false);
                fetchFiles();
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error("Error creating folder:", error);
        }
    };

    const handleUpload = async (e) => {
        const selectedFiles = Array.from(e.target.files);
        if (selectedFiles.length === 0) return;

        setUploading(true);
        const formData = new FormData();
        selectedFiles.forEach(file => {
            formData.append("files", file); // Use "files" key as per backend
        });
        formData.append("path", currentPath);

        try {
            const res = await fetch("/api/admin/file-manager/upload", {
                method: "POST",
                body: formData
            });
            const result = await res.json();
            if (result.success) {
                fetchFiles();
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error("Error uploading files:", error);
        } finally {
            setUploading(false);
            // Clear input so same file can be selected again
            e.target.value = null;
        }
    };

    const handleDelete = async (itemPath, isDir) => {
        if (!confirm(`Are you sure you want to delete this ${isDir ? "folder" : "file"}?`)) return;

        try {
            const res = await fetch(`/api/admin/file-manager/delete?path=${encodeURIComponent(itemPath)}`, {
                method: "DELETE"
            });
            const result = await res.json();
            if (result.success) {
                fetchFiles();
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error("Error deleting item:", error);
        }
    };

    const copyUrl = (url, name) => {
        const fullUrl = `${window.location.origin}${url}`;
        navigator.clipboard.writeText(fullUrl).then(() => {
            setCopySuccess(name);
            setTimeout(() => setCopySuccess(null), 2000);
        });
    };

    const openPreview = (file) => {
        setPreviewItem(file);
        setShowPreviewModal(true);
    };

    const getFileIcon = (fileName) => {
        const ext = fileName.split(".").pop().toLowerCase();
        if (["jpg", "jpeg", "png", "gif", "svg", "webp"].includes(ext)) {
            return <FiImage size={32} />;
        }
        if (["pdf", "doc", "docx", "txt"].includes(ext)) {
            return <FiFileText size={32} />;
        }
        return <FiFile size={32} />;
    };

    const breadcrumbs = currentPath.split("/").filter(p => p);

    return (
        <div className="flex flex-col h-full bg-[#F0F2F5] rounded-2xl overflow-hidden shadow-sm border">
            {/* Toolbar */}
            <header className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm z-10">
                <div className="flex items-center gap-4">
                    <div className="flex items-center bg-gray-50 border rounded-lg p-1">
                        <button
                            onClick={handleBack}
                            disabled={currentPath === ""}
                            className={`p-2 rounded-md transition-colors ${currentPath === "" ? "text-gray-300 pointer-events-none" : "text-gray-600 hover:bg-white hover:shadow-sm"}`}
                            title="Back"
                        >
                            <FiArrowLeft size={18} />
                        </button>
                        <button
                            onClick={() => setCurrentPath("")}
                            className={`p-2 rounded-md transition-colors ${currentPath === "" ? "bg-white shadow-sm text-[#234E70]" : "text-gray-600 hover:bg-white hover:shadow-sm"}`}
                            title="Home"
                        >
                            <FiHome size={18} />
                        </button>
                    </div>

                    <div className="flex items-center text-sm font-semibold text-gray-500 overflow-hidden">
                        {breadcrumbs.length > 0 && <FiChevronRight size={16} className="mx-1 flex-shrink-0" />}
                        <button
                            onClick={() => setCurrentPath("")}
                            className="hover:text-[#234E70] transition-colors flex-shrink-0"
                        >
                            public
                        </button>
                        {breadcrumbs.map((p, i) => (
                            <div key={i} className="flex items-center min-w-0">
                                <FiChevronRight size={16} className="mx-1 flex-shrink-0" />
                                <button
                                    onClick={() => setCurrentPath(breadcrumbs.slice(0, i + 1).join("/"))}
                                    className="hover:text-[#234E70] transition-colors truncate max-w-[100px]"
                                >
                                    {p}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 px-4 py-2 bg-[#234E70] text-white rounded-lg cursor-pointer hover:bg-[#1a3a54] transition-all shadow-md active:scale-95">
                        <FiUpload size={18} />
                        <span className="text-sm font-bold">Upload Files</span>
                        <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} multiple />
                    </label>
                    <button
                        onClick={() => setShowNewFolderModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-[#234E70] text-[#234E70] rounded-lg hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                    >
                        <FiPlus size={18} />
                        <span className="text-sm font-bold">New Folder</span>
                    </button>
                    <button
                        onClick={fetchFiles}
                        className={`p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors ${loading ? "animate-spin" : ""}`}
                    >
                        <FiRefreshCw size={20} />
                    </button>
                </div>
            </header>

            {/* Main View */}
            <main className="flex-1 overflow-auto p-6">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="w-10 h-10 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : files.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <FiFolder size={48} strokeWidth={1} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">This folder is empty</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
                        {files.map((file) => (
                            <div
                                key={file.name}
                                className="group relative bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center text-center transition-all hover:shadow-lg hover:border-[#234E70]/20 hover:-translate-y-1 cursor-pointer"
                                onClick={() => file.isDir && setCurrentPath(currentPath ? `${currentPath}/${file.name}` : file.name)}
                            >
                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-2 transition-colors ${file.isDir ? "bg-amber-50 text-amber-500" : "bg-blue-50 text-blue-500"}`}>
                                    {file.isDir ? <FiFolder size={28} /> : getFileIcon(file.name)}
                                </div>

                                {/* Name */}
                                <p className="text-[13px] font-bold text-gray-700 truncate w-full px-1" title={file.name}>
                                    {file.name}
                                </p>

                                {/* Size for files */}
                                {!file.isDir && (
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                                        {(file.size / 1024).toFixed(1)} KB
                                    </p>
                                )}

                                {/* Actions Hover Menu */}
                                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="flex flex-col gap-1 bg-white border shadow-md rounded-lg overflow-hidden ring-1 ring-black/5">
                                        {!file.isDir && (
                                            <>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); openPreview(file); }}
                                                    className="p-1.5 hover:bg-gray-50 text-[#234E70] transition-colors"
                                                    title="View File"
                                                >
                                                    <FiEye size={14} />
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); copyUrl(file.url, file.name); }}
                                                    className="p-1.5 hover:bg-gray-50 text-gray-600 transition-colors"
                                                    title="Copy URL"
                                                >
                                                    {copySuccess === file.name ? <FiCheck size={14} className="text-green-500" /> : <FiCopy size={14} />}
                                                </button>
                                            </>
                                        )}
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(currentPath ? `${currentPath}/${file.name}` : file.name, file.isDir); }}
                                            className="p-1.5 hover:bg-red-50 text-red-500 transition-colors"
                                            title="Delete"
                                        >
                                            <FiTrash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* New Folder Modal */}
            {showNewFolderModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl scale-in transform transition-all">
                        <div className="flex items-center justify-between p-6 border-b">
                            <h3 className="text-xl font-black text-[#234E70] uppercase tracking-tight">Create New Folder</h3>
                            <button onClick={() => setShowNewFolderModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <FiX size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleCreateFolder} className="p-6">
                            <div className="mb-6">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.1em] mb-2 px-1">Folder Name</label>
                                <input
                                    autoFocus
                                    type="text"
                                    value={newFolderName}
                                    onChange={(e) => setNewFolderName(e.target.value)}
                                    placeholder="Enter folder name..."
                                    className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-[#234E70] focus:ring-0 outline-none transition-all font-bold"
                                />
                            </div>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowNewFolderModal(false)}
                                    className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-400 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-gray-50 transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 bg-[#234E70] text-cyan-50 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-[#1a3a54] shadow-lg shadow-[#234E70]/20 transition-all active:scale-95"
                                >
                                    Create Folder
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Preview Modal */}
            {showPreviewModal && previewItem && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4 sm:p-10">
                    <div className="w-full max-w-5xl h-full flex flex-col items-center justify-center relative">
                        {/* Header */}
                        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm rounded-t-2xl z-20">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg text-white">
                                    {getFileIcon(previewItem.name)}
                                </div>
                                <div className="text-white">
                                    <h3 className="text-sm font-bold truncate max-w-[200px] sm:max-w-md">{previewItem.name}</h3>
                                    <p className="text-[10px] text-white/60 font-medium tracking-wider uppercase">{(previewItem.size / 1024).toFixed(1)} KB</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => copyUrl(previewItem.url, previewItem.name)}
                                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2 px-4"
                                >
                                    {copySuccess === previewItem.name ? <><FiCheck size={18} /> <span className="text-xs font-bold uppercase">Copied</span></> : <><FiCopy size={18} /> <span className="text-xs font-bold uppercase">Copy URL</span></>}
                                </button>
                                <button
                                    onClick={() => setShowPreviewModal(false)}
                                    className="p-2 bg-red-500/20 hover:bg-red-500 text-white rounded-lg transition-all active:scale-95"
                                >
                                    <FiX size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="w-full h-full bg-white/5 rounded-2xl overflow-hidden flex items-center justify-center p-4 pt-20">
                            {previewItem.name.match(/\.(jpg|jpeg|png|gif|svg|webp)$/i) ? (
                                <img
                                    src={previewItem.url}
                                    alt={previewItem.name}
                                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scaleIn"
                                />
                            ) : previewItem.name.match(/\.(pdf)$/i) ? (
                                <iframe
                                    src={previewItem.url}
                                    className="w-full h-full rounded-lg bg-white"
                                    title={previewItem.name}
                                />
                            ) : (
                                <div className="text-center text-white/50">
                                    <FiFileText size={80} strokeWidth={1} className="mx-auto mb-4" />
                                    <p className="text-xl font-bold">Preview not available for this file type</p>
                                    <a
                                        href={previewItem.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block mt-4 px-6 py-2 bg-white text-[#234E70] rounded-xl font-black uppercase text-xs tracking-widest hover:bg-gray-100 transition-all font-bold"
                                    >
                                        Open in New Tab
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <style jsx global>{`
                @keyframes scale-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .scale-in {
                    animation: scale-in 0.2s ease-out;
                }
                .animate-scaleIn {
                    animation: scale-in 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}
