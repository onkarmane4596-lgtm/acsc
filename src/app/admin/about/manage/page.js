"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ManageAboutDepartmentPage() {
  const [aboutList, setAboutList] = useState([]);

  const loadData = () => {
    fetch("/api/admin/about/list")
      .then(res => res.json())
      .then(setAboutList);
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteAbout = async (id) => {
    const ok = await Swal.fire({
      title: "Delete About Department?",
      text: "This will permanently remove content",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
    });

    if (!ok.isConfirmed) return;

    await fetch(`/api/admin/about/delete?id=${id}`, {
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
        Manage About Department
      </h1>

      <div className="space-y-4">
        {aboutList.map((a) => (
          <div
            key={a.id}
            className="bg-white rounded-xl shadow p-5"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="font-bold text-lg">
                  {a.department} → {a.sub_department}
                </h2>

                <div
                  className="text-sm text-gray-600 mt-2 line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: a.content }}
                />
              </div>

              <div className="flex gap-2">
                <a
                  href={`/admin/about/edit/${a.id}`}
                  className="px-4 py-2 rounded bg-yellow-500 text-white"
                >
                  Edit
                </a>

                <button
                  onClick={() => deleteAbout(a.id)}
                  className="px-4 py-2 rounded bg-red-600 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {aboutList.length === 0 && (
          <p className="text-gray-500">
            No About Department content found.
          </p>
        )}
      </div>
    </div>
  );
}
