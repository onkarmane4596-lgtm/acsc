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
      <Input label="Sub Department ID" name="sub_department_id" onChange={handleChange} />
      <Input label="Image URL" name="image" onChange={handleChange} />
      <Input label="Caption" name="caption" onChange={handleChange} />
      <button onClick={save} className="btn">Save</button>
    </div>
  );
}
