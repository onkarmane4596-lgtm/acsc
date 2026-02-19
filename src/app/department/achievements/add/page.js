"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function AddAchievementPage() {
  const router = useRouter();
  const [achievementType, setAchievementType] = useState(null); // 'staff' or 'student'
  const [form, setForm] = useState({
    title: "",
    readMoreType: "link",
    readMoreValue: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReadMoreTypeChange = (type) => {
    setForm({ ...form, readMoreType: type, readMoreValue: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const deptData = localStorage.getItem("department");
    if (!deptData) {
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: "Please login first",
        confirmButtonColor: "#dc2626",
      });
      return;
    }

    const department = JSON.parse(deptData);
    const dept_id = department.dept_id;

    setLoading(true);

    try {
      const endpoint = achievementType === "staff"
        ? "/api/department/achievements/staff/add"
        : "/api/department/achievements/student/add";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dept_id,
          title: form.title,
          read_more_type: form.readMoreType,
          read_more_value: form.readMoreValue,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || result.details || "Failed to add achievement");
      }

      await Swal.fire({
        icon: "success",
        title: "Success!",
        text: `${achievementType === 'staff' ? 'Staff' : 'Student'} achievement added successfully`,
        confirmButtonColor: achievementType === 'staff' ? "#f59e0b" : "#10b981",
      });

      setForm({
        title: "",
        readMoreType: "link",
        readMoreValue: "",
      });
    } catch (error) {
      console.error("Error adding achievement:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "Failed to add achievement. Please try again.",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setLoading(false);
    }
  };

  const themeColors = achievementType === 'staff'
    ? {
      gradient: "from-amber-50 via-orange-50 to-yellow-50",
      iconColor: "text-amber-600",
      buttonGradient: "from-amber-600 to-orange-600",
      buttonHover: "hover:from-amber-700 hover:to-orange-700",
      ringColor: "focus:ring-amber-500",
      borderColor: "border-amber-600",
      bgColor: "bg-amber-50",
      textColor: "text-amber-700",
    }
    : {
      gradient: "from-green-50 via-emerald-50 to-teal-50",
      iconColor: "text-green-600",
      buttonGradient: "from-green-600 to-emerald-600",
      buttonHover: "hover:from-green-700 hover:to-emerald-700",
      ringColor: "focus:ring-green-500",
      borderColor: "border-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
    };

  // Type Selection View
  if (!achievementType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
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
              Add Achievement
            </h1>
            <p className="text-gray-600 ml-13">Select achievement type to continue</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Staff/Teacher Achievement Card */}
            <div
              onClick={() => setAchievementType('staff')}
              className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer hover:shadow-2xl transition-all transform hover:-translate-y-1 border-2 border-transparent hover:border-amber-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-10 h-10 text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Staff/Teacher Achievement</h2>
                <p className="text-gray-600">Add achievements for faculty and staff members</p>
              </div>
            </div>

            {/* Student Achievement Card */}
            <div
              onClick={() => setAchievementType('student')}
              className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer hover:shadow-2xl transition-all transform hover:-translate-y-1 border-2 border-transparent hover:border-green-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-10 h-10 text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Student Achievement</h2>
                <p className="text-gray-600">Add achievements for students</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Add Form View
  return (
    <div className={`min-h-screen bg-gradient-to-br ${themeColors.gradient} p-6`}>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => setAchievementType(null)}
          className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Type Selection
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className={`w-10 h-10 mr-3 ${themeColors.iconColor}`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
              />
            </svg>
            Add {achievementType === 'staff' ? 'Staff/Teacher' : 'Student'} Achievement
          </h1>
          <p className="text-gray-600 ml-13">Add a new {achievementType === 'staff' ? 'staff or teacher' : 'student'} achievement</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Title / Award / Recognition *
              </label>
              <textarea
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder={achievementType === 'staff' ? "e.g., Best Performance Award 2017" : "e.g., National Science Festival 2017-18"}
                rows={3}
                className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 ${themeColors.ringColor} focus:border-transparent transition`}
                required
              />
            </div>

            {/* Read More Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Read More Type *
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => handleReadMoreTypeChange("link")}
                  className={`flex-1 px-4 py-3 rounded-lg border-2 font-semibold transition ${form.readMoreType === "link"
                    ? `${themeColors.borderColor} ${themeColors.bgColor} ${themeColors.textColor}`
                    : `border-gray-300 bg-white text-gray-700 hover:${themeColors.borderColor.replace('border-', 'border-').replace('600', '300')}`
                    }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 mx-auto mb-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                    />
                  </svg>
                  Link (URL)
                </button>
                <button
                  type="button"
                  onClick={() => handleReadMoreTypeChange("text")}
                  className={`flex-1 px-4 py-3 rounded-lg border-2 font-semibold transition ${form.readMoreType === "text"
                    ? `${themeColors.borderColor} ${themeColors.bgColor} ${themeColors.textColor}`
                    : `border-gray-300 bg-white text-gray-700 hover:${themeColors.borderColor.replace('border-', 'border-').replace('600', '300')}`
                    }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 mx-auto mb-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                  Text
                </button>
              </div>
            </div>

            {/* Read More Input */}
            {form.readMoreType === "link" ? (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Read More Link *
                </label>
                <input
                  type="url"
                  name="readMoreValue"
                  value={form.readMoreValue}
                  onChange={handleChange}
                  placeholder="https://example.com/achievement-details"
                  className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 ${themeColors.ringColor} focus:border-transparent transition`}
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Read More Text *
                </label>
                <textarea
                  name="readMoreValue"
                  value={form.readMoreValue}
                  onChange={handleChange}
                  placeholder={achievementType === 'staff' ? "e.g., DAAD Fellowship, Germany" : "e.g., First Prize in State Level Competition"}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 ${themeColors.ringColor} focus:border-transparent transition`}
                  required
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 bg-gradient-to-r ${themeColors.buttonGradient} text-white rounded-lg font-semibold ${themeColors.buttonHover} focus:outline-none focus:ring-2 ${themeColors.ringColor} focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Adding Achievement...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 mr-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                  Add Achievement
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
