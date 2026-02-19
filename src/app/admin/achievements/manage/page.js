"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ManageAchievementsPage() {
  const [deps, setDeps] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [subDepartmentId, setSubDepartmentId] = useState("");

  /* ---------- LOAD DEPARTMENTS ---------- */
  useEffect(() => {
    fetch("/api/admin/departments/with-subs")
      .then(res => res.json())
      .then(setDeps);
  }, []);

  /* ---------- LOAD ACHIEVEMENTS ---------- */
  const loadAchievements = () => {
    const qs = new URLSearchParams();
    if (subDepartmentId) qs.append("sub_department_id", subDepartmentId);

    fetch(`/api/admin/achievements/list?${qs}`)
      .then(res => res.json())
      .then(setAchievements);
  };

  useEffect(() => {
    loadAchievements();
  }, [subDepartmentId]);

  /* ---------- DELETE ---------- */
  const deleteAchievement = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Achievement?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      confirmButtonText: "Yes, Delete",
    });

    if (!confirm.isConfirmed) return;

    await fetch(`/api/admin/achievements/delete?id=${id}`, {
      method: "DELETE",
    });

    Swal.fire({
      icon: "success",
      title: "Deleted",
      timer: 1200,
      showConfirmButton: false,
    });

    loadAchievements();
  };

  /* ---------- FILTERED SUB DEPARTMENTS ---------- */
  const subDepartments = deps.filter(
    d => d.department_id == departmentId
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Manage Achievements
      </h1>

      {/* FILTERS */}
      <div className="bg-white p-4 rounded shadow mb-6 grid md:grid-cols-2 gap-4">
        <select
          value={departmentId}
          onChange={(e) => {
            setDepartmentId(e.target.value);
            setSubDepartmentId("");
          }}
          className="border p-3 rounded"
        >
          <option value="">-- Select Department --</option>
          {[...new Map(deps.map(d => [d.department_id, d])).values()]
            .map(d => (
              <option key={d.department_id} value={d.department_id}>
                {d.department}
              </option>
            ))}
        </select>

        <select
          value={subDepartmentId}
          onChange={(e) => setSubDepartmentId(e.target.value)}
          className="border p-3 rounded"
          disabled={!departmentId}
        >
          <option value="">-- Select Sub Department --</option>
          {subDepartments.map(sd => (
            <option key={sd.sub_department_id} value={sd.sub_department_id}>
              {sd.sub_department}
            </option>
          ))}
        </select>
      </div>

      {/* ACHIEVEMENTS LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map(a => (
          <div
            key={a.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <div className="h-44 bg-gray-200">
              {a.photo ? (
                <img
                  src={a.photo}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}
            </div>

            <div className="p-4 space-y-1">
              <h2 className="font-bold">{a.title}</h2>
              <p className="text-sm text-gray-600">
                {a.achievement_date}
              </p>
              <p className="text-xs text-blue-600">
                {a.department} → {a.sub_department}
              </p>

              <a
                href={`/admin/achievements/edit/${a.id}`}
                className="block text-center mt-3 py-2 rounded bg-yellow-500 text-white"
              >
                Edit
              </a>

              <button
                onClick={() => deleteAchievement(a.id)}
                className="mt-2 w-full py-2 rounded bg-red-600 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
