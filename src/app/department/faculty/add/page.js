"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function AddFacultyPage() {
  const [subs, setSubs] = useState([]);
  const [form, setForm] = useState({
    sub_department_id: "",
    name: "",
    designation: "",
    qualification: "",
  });

  const [photo, setPhoto] = useState(null);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    fetch("/api/admin/sub-departments/list")
      .then(res => res.json())
      .then(setSubs);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    if (!form.sub_department_id || !form.name) {
      Swal.fire({
        icon: "warning",
        title: "Required Fields Missing",
        text: "Please select department and enter faculty name",
      });
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append("photo", photo);
    if (resume) fd.append("resume", resume);

    Swal.fire({
      title: "Saving Faculty...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/faculty", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire({
        icon: "success",
        title: "Faculty Added Successfully",
        timer: 1800,
        showConfirmButton: false,
      });

      setForm({
        sub_department_id: "",
        name: "",
        designation: "",
        qualification: "",
      });
      setPhoto(null);
      setResume(null);
    } else {
      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: "Something went wrong. Try again.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Add Faculty</h1>
          <p className="text-white/80 text-sm">
            Department wise faculty details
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
              name="sub_department_id"
              value={form.sub_department_id}
              onChange={handleChange}
              className="w-full rounded-xl border p-3 focus:ring-2 focus:ring-blue-500"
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
            placeholder="Dr. ABC"
          />

          <Input
            label="Designation"
            name="designation"
            value={form.designation}
            onChange={handleChange}
            placeholder="Assistant Professor"
          />

          <Input
            label="Qualification"
            name="qualification"
            value={form.qualification}
            onChange={handleChange}
            placeholder="Ph.D, NET"
          />

          {/* PHOTO */}
          <FileInput
            label="Faculty Photo"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
          />

          {/* RESUME */}
          <FileInput
            label="Resume (PDF)"
            accept=".pdf"
            onChange={(e) => setResume(e.target.files[0])}
          />

          <button
            onClick={save}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:opacity-90"
          >
            Save Faculty
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- INPUT COMPONENT ---------------- */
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
