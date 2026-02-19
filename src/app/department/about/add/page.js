"use client";


import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import RichTextEditor from "../../components/RichTextEditor";

export default function AddAboutDepartmentPage() {
  const [subs, setSubs] = useState([]);
  const [subDepartmentId, setSubDepartmentId] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("/api/admin/sub-departments/list")
      .then(res => res.json())
      .then(setSubs);
  }, []);

  const save = async () => {
    if (!subDepartmentId || !content) {
      Swal.fire("Required", "Department & content required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("sub_department_id", subDepartmentId);
    fd.append("content", content);
    images.forEach(img => fd.append("images", img));

    Swal.fire({ title: "Saving...", didOpen: () => Swal.showLoading() });

    const res = await fetch("/api/admin/about", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire("Saved", "About Department added", "success");
      setSubDepartmentId("");
      setContent("");
      setImages([]);
    } else {
      Swal.fire("Error", "Failed", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Add About Department</h1>
          <p className="text-white/80 text-sm">
            Slider images & department description
          </p>
        </div>

        <div className="p-6 space-y-5">

          {/* DEPARTMENT */}
          <select
            value={subDepartmentId}
            onChange={e => setSubDepartmentId(e.target.value)}
            className="w-full rounded-xl border p-3 bg-gray-50"
          >
            <option value="">-- Select Department --</option>
            {subs.map(s => (
              <option key={s.id} value={s.id}>
                {s.department} → {s.sub_department}
              </option>
            ))}
          </select>

          {/* SLIDER */}
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={e => setImages([...e.target.files])}
            className="w-full rounded-xl border p-3"
          />

          {/* RICH TEXT */}
          <RichTextEditor value={content} onChange={setContent} />

          <button
            onClick={save}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold"
          >
            Save About Department
          </button>
        </div>
      </div>
    </div>
  );
}
