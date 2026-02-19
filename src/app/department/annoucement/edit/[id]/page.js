"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function EditAchievementPage() {
  const { id } = useParams();
  const router = useRouter();

  const [subs, setSubs] = useState([]);
  const [form, setForm] = useState({
    sub_department_id: "",
    title: "",
    achievement_date: "",
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  
  /* ---------- LOAD DATA ---------- */
  useEffect(() => {
    Promise.all([
      fetch("/api/admin/sub-departments/list").then(r => r.json()),
      fetch(`/api/admin/achievements/get?id=${id}`).then(r => r.json()),
    ]).then(([subsData, a]) => {
      setSubs(subsData);
      setForm({
        sub_department_id: a.sub_department_id,
        title: a.title,
        achievement_date: a.achievement_date || "",
      });
      setLoading(false);
    });
  }, [id]);

  /* ---------- UPDATE ---------- */
  const update = async () => {
    if (!form.sub_department_id || !form.title) {
      Swal.fire("Required", "Department & Title required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("id", id);
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append("photo", photo);

    Swal.fire({
      title: "Updating Achievement...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/achievements/update", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire({
        icon: "success",
        title: "Achievement Updated",
        timer: 1600,
        showConfirmButton: false,
      });

      // ✅ no reload, smooth redirect
      setTimeout(() => {
        router.replace("/admin/achievements/manage");
      }, 1600);

    } else {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Edit Achievement</h1>
          <p className="text-white/80 text-sm">
            Update department achievement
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
            label="Change Photo (optional)"
            accept="image/*"
            onChange={e => setPhoto(e.target.files[0])}
          />

          <button
            onClick={update}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:opacity-90"
          >
            Update Achievement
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
