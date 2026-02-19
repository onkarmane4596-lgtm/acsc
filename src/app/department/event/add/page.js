"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddUpcomingEventPage() {
  const [files, setFiles] = useState([]);

  const [form, setForm] = useState({
    title: "",
    category: "",
    event_date: "",
    description: "",
  });

  const save = async () => {
    if (!form.title || !form.category || !form.event_date || files.length === 0) {
      Swal.fire("Missing Fields", "All fields and files are required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("category", form.category);
    fd.append("event_date", form.event_date);
    fd.append("description", form.description);

    for (let file of files) {
      fd.append("files", file);
    }

    Swal.fire({
      title: "Saving Event...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/upcoming-events", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire("Success", "Event added successfully", "success");
      setForm({ title: "", category: "", event_date: "", description: "" });
      setFiles([]);
    } else {
      Swal.fire("Error", "Failed to save event", "error");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow">
        <div className="bg-blue-600 p-5 text-white rounded-t-xl">
          <h1 className="text-xl font-bold">Add Upcoming Event</h1>
        </div>

        <div className="p-6 space-y-4">
          <input
            placeholder="Title"
            className="w-full p-3 border rounded"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          {/* CATEGORY DROPDOWN */}
<div>
  <label className="font-semibold text-sm">Select Category</label>
  <select
    value={form.category}
    onChange={(e) => setForm({ ...form, category: e.target.value })}
    className="w-full p-3 border rounded-xl bg-gray-50"
  >
    <option value="">-- Select Category --</option>
    <option value="Sport">Sport</option>
    <option value="Scholarship">Scholarship</option>
    <option value="Fees">Fees</option>
    <option value="Workshop">Workshop</option>
    <option value="Cultural">Cultural</option>
    <option value="Academic">Academic</option>
  </select>
</div>


          <input
            type="date"
            className="w-full p-3 border rounded"
            value={form.event_date}
            onChange={(e) => setForm({ ...form, event_date: e.target.value })}
          />

          <textarea
            placeholder="Description"
            rows={4}
            className="w-full p-3 border rounded"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <input
  type="file"
  multiple
  accept="image/*,.pdf,.doc,.docx"
  className="w-full p-3 border rounded"
  onChange={(e) => setFiles([...e.target.files])}
/>


          <button
            onClick={save}
            className="w-full bg-blue-600 text-white py-3 rounded font-semibold"
          >
            Save Event
          </button>
        </div>
      </div>
    </div>
  );
}
