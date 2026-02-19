"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function AddSyllabusPage() {
  const [departments, setDepartments] = useState([]);
  const [subs, setSubs] = useState([]);

  const [departmentId, setDepartmentId] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [subDepartmentId, setSubDepartmentId] = useState("");
  const [year, setYear] = useState("");
  const [file, setFile] = useState(null);

  /* Load departments */
  useEffect(() => {
    fetch("/api/admin/departments/list")
      .then(res => res.json())
      .then(setDepartments);
  }, []);

  /* Load sub-departments ONLY for Arts */
  useEffect(() => {
    const dept = departments.find(d => d.id == departmentId);
    setDepartmentName(dept?.name || "");

    setSubDepartmentId(""); // ✅ RESET (VERY IMPORTANT)

    if (dept?.name !== "Arts") {
      setSubs([]);
      return;
    }

    fetch(`/api/admin/sub-departments/by-department?department_id=${departmentId}`)
      .then(res => res.json())
      .then(setSubs);
  }, [departmentId, departments]);

  const save = async () => {
    if (!departmentId || !year || !file) {
      Swal.fire("Required", "All fields required", "warning");
      return;
    }

    if (departmentName === "Arts" && !subDepartmentId) {
      Swal.fire("Required", "Please select course", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("department_id", departmentId);
    fd.append("year", year);
    fd.append("file", file);

    // ✅ ONLY FOR ARTS
    if (departmentName === "Arts") {
      fd.append("sub_department_id", subDepartmentId);
    }

    const res = await fetch("/api/admin/syllabus", {
      method: "POST",
      body: fd,
    });

    if (res.ok) {
      Swal.fire("Success 🎉", "Syllabus added", "success");
      setDepartmentId("");
      setSubDepartmentId("");
      setYear("");
      setFile(null);
    } else {
      Swal.fire("Error", "Failed", "error");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
      {/* DEPARTMENT */}
      <select
        value={departmentId}
        onChange={e => setDepartmentId(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      >
        <option value="">Select Department</option>
        {departments.map(d => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>

      {/* SUB-DEPARTMENT ONLY FOR ARTS */}
      {departmentName === "Arts" && (
        <select
          value={subDepartmentId}
          onChange={e => setSubDepartmentId(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        >
          <option value="">Select Course</option>
          {subs.map(s => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      )}

      {/* YEAR */}
      <select
        value={year}
        onChange={e => setYear(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      >
        <option value="">Select Year</option>
        <option>First Year</option>
        <option>Second Year</option>
        <option>Third Year</option>
        <option>Fourth Year</option>
      </select>

      {/* FILE */}
      <input
        type="file"
        accept=".pdf"
        onChange={e => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        onClick={save}
        className="w-full py-3 bg-blue-600 text-white rounded"
      >
        Save Syllabus
      </button>
    </div>
  );
}
