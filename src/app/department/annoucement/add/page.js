"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddAnnouncementPage() {
  const [pdf, setPdf] = useState(null);

  const [form, setForm] = useState({
    category: "",
    title: "",
    announcement_date: "",
  });

  const save = async () => {
    if (!form.category || !form.title || !pdf) {
      Swal.fire("Missing Fields", "All fields and PDF are required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("category", form.category);
    fd.append("title", form.title);
    fd.append("announcement_date", form.announcement_date);
    fd.append("pdf", pdf);

    Swal.fire({
      title: "Saving Announcement...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/annoucement", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire("Success", "Announcement added", "success");

      setForm({
        category: "",
        title: "",
        announcement_date: "",
      });
      setPdf(null);
    } else {
      Swal.fire("Error", "Failed to save announcement", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Add Announcement</h1>
          <p className="text-white/80 text-sm">
            Upload PDF for Sport, Scholarship, or Fees
          </p>
        </div>

        {/* FORM */}
        <div className="p-6 space-y-4">

          {/* CATEGORY DROPDOWN */}
          <div>
            <label className="font-semibold text-sm">Select Category</label>
            <select
  value={form.category}
  onChange={e => setForm({ ...form, category: e.target.value })}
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

          {/* TITLE */}
          <div>
            <label className="font-semibold text-sm">Announcement Title</label>
            <input
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Exam Fee Notice"
              className="w-full p-3 border rounded-xl bg-gray-50"
            />
          </div>

          {/* DATE */}
          <div>
            <label className="font-semibold text-sm">Announcement Date</label>
            <input
              type="date"
              value={form.announcement_date}
              onChange={e => setForm({ ...form, announcement_date: e.target.value })}
              className="w-full p-3 border rounded-xl bg-gray-50"
            />
          </div>

          {/* PDF */}
          <div>
            <label className="font-semibold text-sm">Upload PDF</label>
           <input
  type="file"
  onChange={(e) => setPdf(e.target.files[0])}
  className="w-full p-3 border rounded-xl bg-gray-50"
/>
          </div>

          <button
            onClick={save}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold"
          >
            Save Announcement
          </button>
        </div>
      </div>
    </div>
  );
}
