"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddNoticePage() {
  const [pdf, setPdf] = useState(null);

  const [form, setForm] = useState({
    category: "",
    title: "",
    notice_date: "",
  });

  const save = async () => {
    if (!form.category || !form.title || !pdf) {
      Swal.fire("Missing Fields", "All fields and PDF are required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("category", form.category);
    fd.append("title", form.title);
    fd.append("notice_date", form.notice_date);
    fd.append("pdf", pdf);

    Swal.fire({
      title: "Saving Notice...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/notices", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire("Success", "Notice added successfully", "success");

      setForm({
        category: "",
        title: "",
        notice_date: "",
      });
      setPdf(null);
    } else {
      Swal.fire("Error", "Failed to save notice", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Add Notice</h1>
          <p className="text-white/80 text-sm">
            Upload PDF Notice
          </p>
        </div>

        {/* FORM */}
        <div className="p-6 space-y-4">

          {/* CATEGORY */}
          <div>
            <label className="font-semibold text-sm">Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              className="w-full p-3 border rounded-xl bg-gray-50"
            >
              <option value="">-- Select Category --</option>
              <option value="Academic">Academic</option>
              <option value="Sports">Sports</option>
              <option value="Scholarship">Scholarship</option>
              <option value="Fees">Fees</option>
              <option value="Workshop">Workshop</option>
              <option value="Cultural">Cultural</option>
            </select>
          </div>

          {/* TITLE */}
          <div>
            <label className="font-semibold text-sm">Notice Title</label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="Exam Fee Notice"
              className="w-full p-3 border rounded-xl bg-gray-50"
            />
          </div>

          {/* DATE */}
          <div>
            <label className="font-semibold text-sm">Notice Date</label>
            <input
              type="date"
              value={form.notice_date}
              onChange={(e) =>
                setForm({ ...form, notice_date: e.target.value })
              }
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
            Save Notice
          </button>
        </div>
      </div>
    </div>
  );
}
