"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function EditSyllabusPage() {
  const { id } = useParams();
  const router = useRouter();

  const [year, setYear] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetch(`/api/admin/syllabus/get?id=${id}`)
      .then(res => res.json())
      .then(d => setYear(d.year));
  }, [id]);

  const update = async () => {
    const fd = new FormData();
    fd.append("id", id);
    fd.append("year", year);
    if (file) fd.append("file", file);

    await fetch("/api/admin/syllabus/update", {
      method: "POST",
      body: fd,
    });

    Swal.fire("Updated", "Syllabus updated", "success");
    router.push("/admin/syllabus/manage");
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h1 className="text-xl font-bold mb-4">Edit Syllabus</h1>

      <select
        value={year}
        onChange={e => setYear(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      >
        <option>First Year</option>
        <option>Second Year</option>
        <option>Third Year</option>
        <option>Fourth Year</option>
      </select>

      <input
        type="file"
        accept=".pdf"
        onChange={e => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        onClick={update}
        className="w-full py-3 bg-blue-600 text-white rounded"
      >
        Update Syllabus
      </button>
    </div>
  );
}
