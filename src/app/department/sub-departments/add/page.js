"use client";

import { useEffect, useState } from "react";

export default function AddSubDepartmentPage() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    department_id: "",
    name: "",
  });

  useEffect(() => {
    fetch("/api/admin/departments/list")
      .then(res => res.json())
      .then(setDepartments);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.department_id || !form.name) {
      alert("All fields required");
      return;
    }

    const res = await fetch("/api/admin/sub-departments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Sub Department added");
      setForm({ department_id: "", name: "" });
    } else alert("Error");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="font-bold mb-6">Add Sub Department</h1>

        <select
          name="department_id"
          value={form.department_id}
          onChange={handleChange}
          className="w-full border p-3 mb-4"
        >
          <option value="">Select Department</option>
          {departments.map(d => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <Input
          label="Sub Department Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Marathi"
        />

        <button onClick={handleSubmit} className="btn">
          Save
        </button>
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div className="mb-4">
      <label className="block mb-2 font-semibold">{label}</label>
      <input {...props} className="w-full border p-3 rounded" />
    </div>
  );
}
