"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function AddAchievementPage() {
  const [subs, setSubs] = useState([]);
  const [form, setForm] = useState({
    sub_department_id: "",
    title: "",
    achievement_date: "",
  });
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    fetch("/api/admin/sub-departments/list")
      .then(res => res.json())
      .then(setSubs);
  }, []);

  const save = async () => {
    if (!form.sub_department_id || !form.title) {
      Swal.fire({
        icon: "warning",
        title: "Required Fields Missing",
        text: "Please select department and enter title",
      });
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append("photo", photo);

    Swal.fire({
      title: "Saving Achievement...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/achievements", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire({
        icon: "success",
        title: "Achievement Added",
        timer: 1600,
        showConfirmButton: false,
      });

      setForm({
        sub_department_id: "",
        title: "",
        achievement_date: "",
      });
      setPhoto(null);
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to save achievement",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Add Achievement</h1>
          <p className="text-white/80 text-sm">
            Department wise achievements
          </p>
        </div>

        {/* FORM */}
        <div className="p-6 space-y-4">

          {/* DEPARTMENT */}
          <div>
            <label className="font-semibold text-sm mb-2 block">
              Select Department
            </label>
            <select
              value={form.sub_department_id}
              onChange={e =>
                setForm({ ...form, sub_department_id: e.target.value })
              }
              className="w-full rounded-xl border p-3 bg-gray-50 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Department --</option>
              {subs.map(s => (
                <option key={s.id} value={s.id}>
                  {s.department} → {s.sub_department}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Achievement Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="University Level Winner"
          />

          <div>
            <label className="font-semibold text-sm mb-2 block">
              Achievement Date
            </label>
            <input
              type="date"
              value={form.achievement_date}
              onChange={e =>
                setForm({ ...form, achievement_date: e.target.value })
              }
              className="w-full rounded-xl border p-3 bg-gray-50 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <FileInput
            label="Achievement Photo"
            accept="image/*"
            onChange={e => setPhoto(e.target.files[0])}
          />

          <button
            onClick={save}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:opacity-90"
          >
            Save Achievement
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- INPUT ---------------- */
function Input({ label, ...props }) {
  return (
    <div>
      <label className="font-semibold text-sm mb-2 block">
        {label}
      </label>
      <input
        {...props}
        className="w-full rounded-xl border p-3 bg-gray-50 focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

/* ---------------- FILE INPUT ---------------- */
function FileInput({ label, ...props }) {
  return (
    <div>
      <label className="font-semibold text-sm mb-2 block">
        {label}
      </label>
      <input
        type="file"
        {...props}
        className="w-full rounded-xl border p-3 bg-gray-50"
      />
    </div>
  );
}
