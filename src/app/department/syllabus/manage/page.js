"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ManageSyllabusPage() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    fetch("/api/admin/syllabus/list-all")
      .then(res => res.json())
      .then(data => {
        setList(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const remove = async (id) => {
    const ok = await Swal.fire({
      title: "Delete syllabus?",
      text: "PDF file will be permanently deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
    });

    if (!ok.isConfirmed) return;

    await fetch(`/api/admin/syllabus/delete?id=${id}`, {
      method: "DELETE",
    });

    Swal.fire({
      icon: "success",
      title: "Deleted",
      timer: 1200,
      showConfirmButton: false,
    });

    loadData();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Manage Syllabus
      </h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Course</th>
              <th className="p-3 text-left">Year</th>
              <th className="p-3 text-left">PDF</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : list.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No syllabus found
                </td>
              </tr>
            ) : (
              list.map((s) => (
                <tr
                  key={s.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-semibold">
                    {s.department}
                  </td>

                  <td className="p-3">
                    {s.sub_department || "-"}
                  </td>

                  <td className="p-3">
                    {s.year}
                  </td>

                  <td className="p-3">
                    <a
                      href={s.file}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      View PDF
                    </a>
                  </td>

                  <td className="p-3 flex gap-2">
                    <Link
                      href={`/admin/syllabus/edit/${s.id}`}
                      className="px-3 py-1 rounded bg-yellow-500 text-white text-sm"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => remove(s.id)}
                      className="px-3 py-1 rounded bg-red-600 text-white text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
