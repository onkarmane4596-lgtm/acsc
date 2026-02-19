"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiUploadCloud, FiFileText, FiCalendar, FiCheckCircle, FiX } from "react-icons/fi";

export default function AddAcademicCalendarPage() {
    const [year, setYear] = useState("");
    const [yearOptions, setYearOptions] = useState([]);
    const [calendarFile, setCalendarFile] = useState(null);
    const [timetableFile, setTimetableFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Generate Year Options: Current, Prev 3, Next 3
        const currentYear = new Date().getFullYear();
        const options = [];

        // Previous 3 years
        for (let i = 3; i >= 1; i--) {
            const start = currentYear - i;
            options.push(`${start}-${start + 1}`);
        }

        // Current year
        options.push(`${currentYear}-${currentYear + 1}`);

        // Next 3 years
        for (let i = 1; i <= 3; i++) {
            const start = currentYear + i;
            options.push(`${start}-${start + 1}`);
        }

        setYearOptions(options);
        // Default to current year
        setYear(`${currentYear}-${currentYear + 1}`);
    }, []);

    const handleFileValidation = (file) => {
        if (file.type !== "application/pdf") {
            Swal.fire({ icon: "error", title: "Invalid File", text: "Only PDF files are allowed", confirmButtonColor: "#0097B2" });
            return false;
        }
        if (file.size > 10 * 1024 * 1024) {
            Swal.fire({ icon: "error", title: "File Too Large", text: "Max size is 10MB", confirmButtonColor: "#0097B2" });
            return false;
        }
        return true;
    };

    const handleCalendarChange = (e) => {
        const file = e.target.files[0];
        if (file && handleFileValidation(file)) {
            setCalendarFile(file);
        }
    };

    const handleTimetableChange = (e) => {
        const file = e.target.files[0];
        if (file && handleFileValidation(file)) {
            setTimetableFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const deptData = localStorage.getItem("department");
        if (!deptData) {
            Swal.fire({ icon: "error", title: "Auth Error", text: "Please login first", confirmButtonColor: "#0097B2" });
            return;
        }
        const { dept_id } = JSON.parse(deptData);

        if (!calendarFile && !timetableFile) {
            Swal.fire({ icon: "warning", title: "Missing Files", text: "Please upload at least one file", confirmButtonColor: "#f59e0b" });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("dept_id", dept_id);
            formData.append("year", year);
            if (calendarFile) formData.append("calendar_file", calendarFile);
            if (timetableFile) formData.append("timetable_file", timetableFile);

            const res = await fetch("/api/department/academic-calendar/add", {
                method: "POST",
                body: formData
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Uploaded successfully!",
                confirmButtonColor: "#10b981",
                timer: 1500
            });

            setCalendarFile(null);
            setTimetableFile(null);

        } catch (error) {
            Swal.fire({ icon: "error", title: "Upload Failed", text: error.message, confirmButtonColor: "#ef4444" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center animate-fade-in">
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 mb-2">
                        Academic Calendar & Time Table
                    </h1>
                    <p className="text-gray-600">Upload documents for the academic year</p>
                </div>

                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Year Selection */}
                        <div className="animate-slide-down">
                            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                <span className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">1</span>
                                Select Academic Year
                            </label>
                            <select
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-lg bg-white"
                            >
                                {yearOptions.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>

                        {/* Academic Calendar Upload */}
                        <div className="animate-slide-down" style={{ animationDelay: "0.1s" }}>
                            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                <span className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">2</span>
                                Academic Calendar (PDF)
                            </label>

                            {!calendarFile ? (
                                <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 hover:bg-teal-50 hover:border-teal-400 transition-all text-center cursor-pointer relative">
                                    <input type="file" id="calendar-upload" accept=".pdf" onChange={handleCalendarChange} className="hidden" />
                                    <label htmlFor="calendar-upload" className="cursor-pointer">
                                        <FiUploadCloud className="w-12 h-12 text-teal-500 mx-auto mb-2" />
                                        <p className="font-bold text-gray-700">Click to upload Academic Calendar</p>
                                    </label>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4 bg-green-50 p-4 rounded-2xl border border-green-200">
                                    <FiFileText className="w-10 h-10 text-green-600" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-800">{calendarFile.name}</p>
                                        <p className="text-xs text-gray-500">{(calendarFile.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                    <button type="button" onClick={() => setCalendarFile(null)} className="text-red-500 hover:text-red-700">
                                        <FiX className="w-6 h-6" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Time Table Upload */}
                        <div className="animate-slide-down" style={{ animationDelay: "0.2s" }}>
                            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                <span className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">3</span>
                                Time Table (PDF)
                            </label>

                            {!timetableFile ? (
                                <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 hover:bg-purple-50 hover:border-purple-400 transition-all text-center cursor-pointer">
                                    <input type="file" id="timetable-upload" accept=".pdf" onChange={handleTimetableChange} className="hidden" />
                                    <label htmlFor="timetable-upload" className="cursor-pointer">
                                        <FiUploadCloud className="w-12 h-12 text-purple-500 mx-auto mb-2" />
                                        <p className="font-bold text-gray-700">Click to upload Time Table</p>
                                    </label>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4 bg-purple-50 p-4 rounded-2xl border border-purple-200">
                                    <FiFileText className="w-10 h-10 text-purple-600" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-800">{timetableFile.name}</p>
                                        <p className="text-xs text-gray-500">{(timetableFile.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                    <button type="button" onClick={() => setTimetableFile(null)} className="text-red-500 hover:text-red-700">
                                        <FiX className="w-6 h-6" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading || (!calendarFile && !timetableFile)}
                            className="w-full py-4 bg-gradient-to-r from-teal-600 to-blue-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Uploading..." : "Upload Documents"}
                        </button>
                    </form>
                </div>
            </div>
            <style jsx>{`
                @keyframes slide-down {
                  from { opacity: 0; transform: translateY(-10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-down {
                  animation: slide-down 0.5s ease-out forwards;
                  opacity: 0;
                }
              `}</style>
        </div>
    );
}
