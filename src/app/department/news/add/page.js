"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddNewsPage() {
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    title: "",
    news_date: "",
  });

  const save = async () => {
    if (!form.title || !image) {
      Swal.fire("Missing Fields", "Title and Image are required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("news_date", form.news_date);
    fd.append("image", image);

    Swal.fire({
      title: "Saving News...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/news", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire("Success", "News added successfully", "success");
      setForm({ title: "", news_date: "" });
      setImage(null);
    } else {
      Swal.fire("Error", "Failed to save news", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl">

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Add News</h1>
          <p className="text-white/80 text-sm">Upload Image News</p>
        </div>

        <div className="p-6 space-y-4">

          <div>
            <label className="font-semibold text-sm">News Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full p-3 border rounded-xl bg-gray-50"
            />
          </div>

          <div>
            <label className="font-semibold text-sm">News Date</label>
            <input
              type="date"
              value={form.news_date}
              onChange={(e) => setForm({ ...form, news_date: e.target.value })}
              className="w-full p-3 border rounded-xl bg-gray-50"
            />
          </div>

          <div>
            <label className="font-semibold text-sm">Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full p-3 border rounded-xl bg-gray-50"
            />
          </div>

          <button
            onClick={save}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold"
          >
            Save News
          </button>
        </div>
      </div>
    </div>
  );
}
