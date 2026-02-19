"use client";
import { useState } from "react";

export default function AddGalleryPage() {
  const [form, setForm] = useState({
    sub_department_id: "",
    image: "",
    caption: "",
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("Image added");
  };

  return (
    <div className="box">
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Sub Department ID</label>
        <input name="sub_department_id" onChange={handleChange} className="w-full border p-3" />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Image URL</label>
        <input name="image" onChange={handleChange} className="w-full border p-3" />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Caption</label>
        <input name="caption" onChange={handleChange} className="w-full border p-3" />
      </div>
      <button onClick={save} className="btn">Save</button>
    </div>
  );
}
