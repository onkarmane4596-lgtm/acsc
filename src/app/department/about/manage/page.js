"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";

export default function ManagePage() {
  const [images, setImages] = useState([]);
  const [texts, setTexts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingText, setEditingText] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", content: "" });
  const editorRef = useState(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const deptData = localStorage.getItem("department");
      if (!deptData) return;
      const department = JSON.parse(deptData);
      const dept_id = department.dept_id;

      const res = await fetch(`/api/department/about/manage?dept_id=${dept_id}`);
      const data = await res.json();

      if (res.ok) {
        setImages(data.images || []);
        setTexts(data.texts || []);
      } else {
        console.error("Error fetching content:", data.error);
      }
    } catch (error) {
      console.error("Error fetching content:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteImage = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This image will be permanently deleted",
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

        const res = await fetch(`/api/department/about/deleteImage/${id}?dept_id=${dept_id}`, {
          method: "DELETE"
        });

        const data = await res.json();

        if (res.ok) {
          setImages(images.filter((img) => img.id !== id));

          await Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Image has been deleted",
            confirmButtonColor: "#2563eb",
            timer: 1500,
            showConfirmButton: false,
          });
        } else {
          await Swal.fire({
            icon: "error",
            title: "Error",
            text: data.error || "Failed to delete image",
            confirmButtonColor: "#dc2626",
          });
        }
      } catch (error) {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete image",
          confirmButtonColor: "#dc2626",
        });
      }
    }
  };

  const handleEditText = (text) => {
    setEditingText(text.id);
    setEditForm({ title: text.title, content: text.content });
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const handleSaveEdit = async () => {
    try {
      const deptData = localStorage.getItem("department");
      if (!deptData) return;
      const department = JSON.parse(deptData);
      const dept_id = department.dept_id;

      const res = await fetch(`/api/department/about/updateText/${editingText}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...editForm, dept_id }),
      });

      const data = await res.json();

      if (res.ok) {
        setTexts(texts.map(text =>
          text.id === editingText
            ? { ...text, title: editForm.title, content: editForm.content }
            : text
        ));

        setEditingText(null);
        setEditForm({ title: "", content: "" });

        await Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "Text content has been updated",
          confirmButtonColor: "#2563eb",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: data.error || "Failed to update text content",
          confirmButtonColor: "#dc2626",
        });
      }
    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update text content",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  const handleDeleteText = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This text content will be permanently deleted",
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

        const res = await fetch(`/api/department/about/deleteText/${id}?dept_id=${dept_id}`, {
          method: "DELETE"
        });

        const data = await res.json();

        if (res.ok) {
          setTexts(texts.filter((text) => text.id !== id));

          await Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Text content has been deleted",
            confirmButtonColor: "#2563eb",
            timer: 1500,
            showConfirmButton: false,
          });
        } else {
          await Swal.fire({
            icon: "error",
            title: "Error",
            text: data.error || "Failed to delete text content",
            confirmButtonColor: "#dc2626",
          });
        }
      } catch (error) {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete text content",
          confirmButtonColor: "#dc2626",
        });
      }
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
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Manage About Department</h1>
        <p className="text-blue-100">View, edit, and manage your department content</p>
      </div>

      {/* Images Section */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Images Gallery</h2>
          <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
            {images.length} Images
          </span>
        </div>

        {images.length === 0 ? (
          <div className="text-center py-12">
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
            <p className="text-gray-500 text-lg">No images uploaded yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image) => (
              <div key={image.id} className="group relative bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={image.url}
                    alt="Department"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-500 flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4 mr-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                      />
                    </svg>
                    {image.uploaded_at}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => handleDeleteImage(image.id)}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Text Content Section */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Text Content</h2>
          <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
            {texts.length} Articles
          </span>
        </div>

        {texts.length === 0 ? (
          <div className="text-center py-12">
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
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
            <p className="text-gray-500 text-lg">No text content added yet</p>
          </div>
        ) : (
          <div className="space-y-6">
            {texts.map((text) => (
              <div
                key={text.id}
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
              >
                {editingText === text.id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-lg"
                    />

                    {/* Rich Text Editor Toolbar */}
                    <div className="border-2 border-blue-300 rounded-lg overflow-hidden">
                      <div className="bg-gray-100 border-b border-gray-300 p-2 flex flex-wrap gap-1">
                        <button type="button" onClick={() => execCommand('bold')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Bold">
                          <strong>B</strong>
                        </button>
                        <button type="button" onClick={() => execCommand('italic')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Italic">
                          <em>I</em>
                        </button>
                        <button type="button" onClick={() => execCommand('underline')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Underline">
                          <u>U</u>
                        </button>
                        <button type="button" onClick={() => execCommand('insertUnorderedList')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Bullet List">
                          ☰
                        </button>
                        <button type="button" onClick={() => execCommand('insertOrderedList')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Numbered List">
                          1.
                        </button>
                        <button type="button" onClick={() => execCommand('justifyLeft')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Align Left">
                          ≡
                        </button>
                        <button type="button" onClick={() => execCommand('justifyCenter')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Align Center">
                          ≡
                        </button>
                        <button type="button" onClick={() => execCommand('justifyRight')} className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200" title="Align Right">
                          ≡
                        </button>
                      </div>
                      <div
                        contentEditable
                        suppressContentEditableWarning
                        onInput={(e) => setEditForm({ ...editForm, content: e.currentTarget.innerHTML })}
                        dangerouslySetInnerHTML={{ __html: editForm.content }}
                        className="min-h-[200px] p-4 focus:outline-none bg-white"
                        style={{ maxHeight: '400px', overflowY: 'auto' }}
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveEdit}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => {
                          setEditingText(null);
                          setEditForm({ title: "", content: "" });
                        }}
                        className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-6 h-6 mr-2 text-blue-600"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                          />
                        </svg>
                        {text.title}
                      </h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditText(text)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold flex items-center gap-1"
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
                          onClick={() => handleDeleteText(text.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-semibold flex items-center gap-1"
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
                    <div
                      className="text-gray-700 leading-relaxed mb-4"
                      dangerouslySetInnerHTML={{ __html: text.content }}
                      style={{ textAlign: 'justify' }}
                    />
                    <div className="flex items-center text-sm text-gray-500 pt-3 border-t border-gray-200">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-4 h-4 mr-1"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                        />
                      </svg>
                      Created: {text.created_at}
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
