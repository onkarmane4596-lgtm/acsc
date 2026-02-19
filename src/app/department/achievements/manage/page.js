"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ManageAchievementsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("staff"); // 'staff' or 'student'
  const [staffAchievements, setStaffAchievements] = useState([]);
  const [studentAchievements, setStudentAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingAchievement, setEditingAchievement] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    readMoreType: "link",
    readMoreValue: "",
  });

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    try {
      const deptData = localStorage.getItem("department");
      if (!deptData) return;
      const department = JSON.parse(deptData);
      const dept_id = department.dept_id;

      const [staffRes, studentRes] = await Promise.all([
        fetch(`/api/department/achievements/staff/list?dept_id=${dept_id}`),
        fetch(`/api/department/achievements/student/list?dept_id=${dept_id}`),
      ]);

      const staffData = await staffRes.json();
      const studentData = await studentRes.json();

      if (Array.isArray(staffData)) {
        setStaffAchievements(staffData);
      }

      if (Array.isArray(studentData)) {
        setStudentAchievements(studentData);
      }
    } catch (error) {
      console.error("Error fetching achievements:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, type) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete this achievement",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const deptData = localStorage.getItem("department");
        if (!deptData) return;
        const department = JSON.parse(deptData);
        const dept_id = department.dept_id;

        const endpoint =
          type === "staff"
            ? `/api/department/achievements/staff/delete/${id}?dept_id=${dept_id}`
            : `/api/department/achievements/student/delete/${id}?dept_id=${dept_id}`;

        const res = await fetch(endpoint, {
          method: "DELETE",
        });

        const data = await res.json();

        if (res.ok) {
          if (type === 'staff') {
            setStaffAchievements(staffAchievements.filter((a) => a.id !== id));
          } else {
            setStudentAchievements(studentAchievements.filter((a) => a.id !== id));
          }

          await Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Achievement has been deleted",
            confirmButtonColor: type === 'staff' ? "#f59e0b" : "#10b981",
            timer: 1500,
            showConfirmButton: false,
          });
        } else {
          throw new Error(data.error || "Failed to delete");
        }
      } catch (error) {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: error.message || "Failed to delete achievement",
          confirmButtonColor: "#dc2626",
        });
      }
    }
  };

  const handleEdit = (achievement, type) => {
    setEditingAchievement({ id: achievement.id, type });
    setEditForm({
      title: achievement.title,
      readMoreType: achievement.read_more_type,
      readMoreValue: achievement.read_more_value,
    });
  };

  const handleEditFormChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditReadMoreTypeChange = (type) => {
    setEditForm({ ...editForm, readMoreType: type, readMoreValue: "" });
  };

  const handleSaveEdit = async () => {
    try {
      const deptData = localStorage.getItem("department");
      if (!deptData) return;
      const department = JSON.parse(deptData);
      const dept_id = department.dept_id;

      const endpoint =
        editingAchievement.type === 'staff'
          ? `/api/department/achievements/staff/update/${editingAchievement.id}`
          : `/api/department/achievements/student/update/${editingAchievement.id}`;

      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...editForm, dept_id }),
      });

      const data = await res.json();

      if (res.ok) {
        // Update the achievement in the list
        if (editingAchievement.type === 'staff') {
          setStaffAchievements(
            staffAchievements.map((a) =>
              a.id === editingAchievement.id
                ? {
                  ...a,
                  title: editForm.title,
                  read_more_type: editForm.readMoreType,
                  read_more_value: editForm.readMoreValue,
                }
                : a
            )
          );
        } else {
          setStudentAchievements(
            studentAchievements.map((a) =>
              a.id === editingAchievement.id
                ? {
                  ...a,
                  title: editForm.title,
                  read_more_type: editForm.readMoreType,
                  read_more_value: editForm.readMoreValue,
                }
                : a
            )
          );
        }

        setEditingAchievement(null);
        setEditForm({ title: "", readMoreType: "link", readMoreValue: "" });

        await Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "Achievement has been updated",
          confirmButtonColor: editingAchievement.type === 'staff' ? "#f59e0b" : "#10b981",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        throw new Error(data.error || "Failed to update");
      }
    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "Failed to update achievement",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingAchievement(null);
    setEditForm({ title: "", readMoreType: "link", readMoreValue: "" });
  };

  const handleReorder = async (id, direction, type) => {
    try {
      const deptData = localStorage.getItem("department");
      if (!deptData) return;
      const department = JSON.parse(deptData);
      const dept_id = department.dept_id;

      const endpoint =
        type === 'staff'
          ? `/api/department/achievements/staff/reorder/${id}`
          : `/api/department/achievements/student/reorder/${id}`;

      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ direction, dept_id }),
      });

      const data = await res.json();

      if (res.ok) {
        fetchAchievements();
      } else {
        throw new Error(data.error || "Failed to reorder");
      }
    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "Failed to reorder achievement",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  const renderTable = (achievements, type) => {
    const themeColors = type === 'staff'
      ? {
        headerGradient: "from-amber-600 to-orange-600",
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600",
        editButton: "bg-amber-600 hover:bg-amber-700",
        ringColor: "ring-amber-500",
      }
      : {
        headerGradient: "from-green-600 to-emerald-600",
        iconBg: "bg-green-100",
        iconColor: "text-green-600",
        editButton: "bg-green-600 hover:bg-green-700",
        ringColor: "ring-green-500",
      };

    if (achievements.length === 0) {
      return (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-16 h-16 mx-auto text-gray-400 mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
            />
          </svg>
          <p className="text-gray-500 text-lg mb-4">No {type} achievements added yet</p>
          <button
            onClick={() => router.push("/department/achievements/add")}
            className={`px-6 py-3 ${themeColors.editButton} text-white rounded-lg font-semibold transition`}
          >
            Add Your First Achievement
          </button>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`bg-gradient-to-r ${themeColors.headerGradient} text-white`}>
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Sr.No</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Title of award/recognition</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Read More</th>
                <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {achievements.map((achievement, index) => (
                <tr key={achievement.id} className="hover:bg-gray-50 transition">
                  {editingAchievement?.id === achievement.id && editingAchievement?.type === type ? (
                    // Edit Mode
                    <>
                      <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                      <td className="px-6 py-4">
                        <textarea
                          name="title"
                          value={editForm.title}
                          onChange={handleEditFormChange}
                          rows={3}
                          className={`w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:${themeColors.ringColor} text-sm`}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditReadMoreTypeChange("link")}
                              className={`flex-1 px-2 py-1 rounded text-xs font-semibold transition ${editForm.readMoreType === "link"
                                ? `${themeColors.editButton.split(' ')[0]} text-white`
                                : "bg-gray-200 text-gray-700"
                                }`}
                            >
                              Link
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditReadMoreTypeChange("text")}
                              className={`flex-1 px-2 py-1 rounded text-xs font-semibold transition ${editForm.readMoreType === "text"
                                ? `${themeColors.editButton.split(' ')[0]} text-white`
                                : "bg-gray-200 text-gray-700"
                                }`}
                            >
                              Text
                            </button>
                          </div>
                          {editForm.readMoreType === "link" ? (
                            <input
                              type="url"
                              name="readMoreValue"
                              value={editForm.readMoreValue}
                              onChange={handleEditFormChange}
                              placeholder="Enter URL"
                              className={`w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:${themeColors.ringColor} text-sm`}
                            />
                          ) : (
                            <textarea
                              name="readMoreValue"
                              value={editForm.readMoreValue}
                              onChange={handleEditFormChange}
                              rows={2}
                              placeholder="Enter text"
                              className={`w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:${themeColors.ringColor} text-sm`}
                            />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={handleSaveEdit}
                            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    // View Mode
                    <>
                      <td className="px-6 py-4 text-sm text-gray-600 font-medium">{index + 1}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">{achievement.title}</td>
                      <td className="px-6 py-4 text-sm">
                        {achievement.read_more_type === 'link' ? (
                          <a
                            href={achievement.read_more_value}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 underline"
                          >
                            click here
                          </a>
                        ) : (
                          <span className="text-gray-700">{achievement.read_more_value}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-center items-center">
                          <div className="flex flex-col gap-1">
                            {index > 0 && (
                              <button
                                onClick={() => handleReorder(achievement.id, 'up', type)}
                                className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                title="Move Up"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                                </svg>
                              </button>
                            )}
                            {index < achievements.length - 1 && (
                              <button
                                onClick={() => handleReorder(achievement.id, 'down', type)}
                                className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                title="Move Down"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                              </button>
                            )}
                          </div>
                          <button
                            onClick={() => handleEdit(achievement, type)}
                            className={`px-3 py-1 ${themeColors.editButton} text-white rounded transition text-sm`}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(achievement.id, type)}
                            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const currentAchievements = activeTab === 'staff' ? staffAchievements : studentAchievements;
  const themeColors = activeTab === 'staff'
    ? { iconBg: "bg-amber-100", iconColor: "text-amber-600" }
    : { iconBg: "bg-green-100", iconColor: "text-green-600" };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10 mr-3 text-purple-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                />
              </svg>
              Manage Achievements
            </h1>
            <p className="text-gray-600 ml-13">View and manage all achievements</p>
          </div>
          <button
            onClick={() => router.push("/department/achievements/add")}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition shadow-lg flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Achievement
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('staff')}
              className={`flex-1 px-6 py-4 font-semibold transition ${activeTab === 'staff'
                ? 'border-b-4 border-amber-600 text-amber-600 bg-amber-50'
                : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                Staff/Teacher ({staffAchievements.length})
              </div>
            </button>
            <button
              onClick={() => setActiveTab('student')}
              className={`flex-1 px-6 py-4 font-semibold transition ${activeTab === 'student'
                ? 'border-b-4 border-green-600 text-green-600 bg-green-50'
                : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
                Student ({studentAchievements.length})
              </div>
            </button>
          </div>
        </div>

        {/* Count Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className={`p-4 ${themeColors.iconBg} rounded-lg`}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className={`w-8 h-8 ${themeColors.iconColor}`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total {activeTab === 'staff' ? 'Staff/Teacher' : 'Student'} Achievements</p>
              <p className="text-3xl font-bold text-gray-800">{currentAchievements.length}</p>
            </div>
          </div>
        </div>

        {/* Table */}
        {renderTable(currentAchievements, activeTab)}
      </div>
    </div>
  );
}
