"use client";

import { useEffect, useState } from "react";
import { FiBookOpen, FiLayers } from "react-icons/fi";

export default function DepartmentCourseSelect({
  departmentId,
  setDepartmentId,
  subDepartmentId,
  setSubDepartmentId,
}) {
  const [departments, setDepartments] = useState([]);
  const [subs, setSubs] = useState([]);

  /* Load Departments */
  useEffect(() => {
    fetch("/api/admin/departments/list")
      .then(res => res.json())
      .then(setDepartments);
  }, []);

  /* Load Sub-Departments */
  useEffect(() => {
    if (!departmentId) {
      setSubs([]);
      setSubDepartmentId("");
      return;
    }

    fetch(`/api/admin/sub-departments/by-department?department_id=${departmentId}`)
      .then(res => res.json())
      .then(setSubs);
  }, [departmentId]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-5 rounded-2xl shadow-md space-y-5">

      {/* Department */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
          <FiLayers className="text-blue-600" />
          Select Department
        </label>

        <select
          value={departmentId}
          onChange={e => setDepartmentId(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white p-3
                     focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">-- Choose Department --</option>
          {departments.map(d => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Sub-Department */}
      <div className={`transition ${subs.length ? "opacity-100" : "opacity-40"}`}>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
          <FiBookOpen className="text-cyan-600" />
          Select Course
        </label>

        <select
          value={subDepartmentId}
          onChange={e => setSubDepartmentId(e.target.value)}
          disabled={!subs.length}
          className="w-full rounded-xl border border-gray-300 bg-white p-3
                     focus:ring-2 focus:ring-cyan-500 focus:outline-none
                     disabled:bg-gray-100"
        >
          <option value="">-- Choose Course --</option>
          {subs.map(s => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        {!subs.length && (
          <p className="text-xs text-gray-500 mt-1">
            Select department first
          </p>
        )}
      </div>
    </div>
  );
}
