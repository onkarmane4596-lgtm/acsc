"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function EditFacultyPage() {
  const { id } = useParams();
  const router = useRouter();

  const [subs, setSubs] = useState([]);
  const [form, setForm] = useState({
    sub_department_id: "",
    name: "",
    designation: "",
    qualification: "",
  });

  const [photo, setPhoto] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ---------- LOAD DATA ---------- */
  useEffect(() => {
    Promise.all([
      fetch("/api/admin/sub-departments/list").then(res => res.json()),
      fetch(`/api/admin/faculty/get?id=${id}`).then(res => res.json()),
    ]).then(([subsData, faculty]) => {
      setSubs(subsData);
      setForm({
        sub_department_id: faculty.sub_department_id,
        name: faculty.name,
        designation: faculty.designation || "",
        qualification: faculty.qualification || "",
      });
      setLoading(false);
    });
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ---------- UPDATE ---------- */
  const updateFaculty = async () => {
    if (!form.sub_department_id || !form.name) {
      Swal.fire("Required", "Department & Name required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("id", id);
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append("photo", photo);
    if (resume) fd.append("resume", resume);

    Swal.fire({
      title: "Updating Faculty...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/faculty/update", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire({
        icon: "success",
        title: "Faculty Updated Successfully",
        timer: 1600,
        showConfirmButton: false,
      });

      // 👇 NO RELOAD, smooth navigation
      setTimeout(() => {
        router.replace("/admin/faculty/manage");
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
          <h1 className="text-2xl font-bold">Edit Faculty</h1>
          <p className="text-white/80 text-sm">
            Update faculty details
          </p>
        </div>

        {/* FORM */}
        <div className="p-6 space-y-4">

          {/* DEPARTMENT */}
          <div>
            <label className="font-semibold text-sm mb-2 block">
              Department
            </label>
            <select
              name="sub_department_id"
              value={form.sub_department_id}
              onChange={handleChange}
              className="w-full rounded-xl border p-3 bg-gray-50 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Department --</option>
              {subs.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.department} → {s.sub_department}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Faculty Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <Input
            label="Designation"
            name="designation"
            value={form.designation}
            onChange={handleChange}
          />

          <Input
            label="Qualification"
            name="qualification"
            value={form.qualification}
            onChange={handleChange}
          />

          <FileInput
            label="Change Photo (optional)"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
          />

          <FileInput
            label="Change Resume (optional)"
            accept=".pdf"
            onChange={(e) => setResume(e.target.files[0])}
          />

          <button
            onClick={updateFaculty}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:opacity-90"
          >
            Update Faculty
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- COMPONENTS ---------- */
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
