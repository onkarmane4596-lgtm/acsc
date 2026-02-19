"use client";
import { useState } from "react";

export default function AddBlogPage() {
  const [form, setForm] = useState({
    sub_department_id: "",
    title: "",
    content: "",
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    await fetch("/api/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("Blog added");
  };

  return (
    <div className="box">
      <Input label="Sub Department ID" name="sub_department_id" onChange={handleChange} />
      <Input label="Title" name="title" onChange={handleChange} />
      <textarea
        name="content"
        onChange={handleChange}
        className="w-full border p-3 mb-4"
        rows={5}
      />
      <button onClick={save} className="btn">Save</button>
    </div>
  );
}
