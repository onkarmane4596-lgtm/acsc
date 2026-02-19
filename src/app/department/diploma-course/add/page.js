"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiUploadCloud, FiFileText, FiCheckCircle, FiX, FiAward } from "react-icons/fi";

export default function AddDiplomaCoursePage() {
    const [programType, setProgramType] = useState("");
    const [year, setYear] = useState("");
    const [semester, setSemester] = useState("");
    const [courseName, setCourseName] = useState("");
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const getYearOptions = () => {
        if (programType === "UG") {
            return ["I", "II", "III", "IV"];
        } else if (programType === "PG") {
            return ["I", "II"];
        }
        return [];
    };

    const getSemesterOptions = () => {
        if (programType === "UG") {
            switch (year) {
                case "I": return ["I", "II"];
                case "II": return ["III", "IV"];
                case "III": return ["V", "VI"];
                case "IV": return ["VII", "VIII"];
                default: return [];
            }
        } else if (programType === "PG") {
            switch (year) {
                case "I": return ["I", "II"];
                case "II": return ["III", "IV"];
                default: return [];
            }
        }
        return [];
    };

    useEffect(() => {
        setYear("");
        setSemester("");
    }, [programType]);

    useEffect(() => {
        setSemester("");
    }, [year]);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileValidation(e.dataTransfer.files[0]);
        }
    };

    const handleFileValidation = (selectedFile) => {
        if (selectedFile.type !== "application/pdf") {
            Swal.fire({
                icon: "error",
                title: "Invalid File Type",
                text: "Please upload a PDF file only",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            Swal.fire({
                icon: "error",
                title: "File Too Large",
                text: "Maximum file size is 10MB",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
            return;
        }

        setFile(selectedFile);
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            handleFileValidation(selectedFile);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const deptData = localStorage.getItem("department");
        if (!deptData) {
            await Swal.fire({
                icon: "error",
                title: "Authentication Required",
                text: "Please login first",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
            return;
        }

        const department = JSON.parse(deptData);
        const dept_id = department.dept_id;

        if (!programType || !year || !semester || !courseName || !file) {
            await Swal.fire({
                icon: "warning",
                title: "Required Fields Missing",
                text: "Please fill all fields and upload a PDF",
                confirmButtonColor: "#f59e0b",
                customClass: { popup: "rounded-2xl" },
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("dept_id", dept_id);
            formData.append("program_type", programType);
            formData.append("year", year);
            formData.append("semester", semester);
            formData.append("course_name", courseName);
            formData.append("file", file);

            const res = await fetch("/api/department/diploma-course/add", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Failed to add diploma course");
            }

            await Swal.fire({
                icon: "success",
                title: "Success!",
                html: `<p class="text-gray-600">Diploma course uploaded successfully</p>`,
                confirmButtonColor: "#10b981",
                customClass: { popup: "rounded-2xl" },
            });

            // Only clear course name and file - keep program type, year, and semester selected
            setCourseName("");
            setFile(null);
            const fileInput = document.getElementById("pdf-upload");
            if (fileInput) fileInput.value = "";
        } catch (error) {
            console.error("Error adding diploma course:", error);
            await Swal.fire({
                icon: "error",
                title: "Upload Failed",
                text: error.message || "Failed to add diploma course. Please try again.",
                confirmButtonColor: "#0097B2",
                customClass: { popup: "rounded-2xl" },
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Animated Header */}
                <div className="mb-8 text-center animate-fade-in">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl shadow-2xl mb-4 transform hover:scale-110 transition-transform duration-300">
                        <FiAward className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-5xl font-extrabold bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent mb-3">
                        Add Diploma Course
                    </h1>
                    <p className="text-gray-600 text-lg">Upload diploma course syllabus for UG or PG programs</p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"></div>
                        <div className="h-1 w-1 bg-cyan-500 rounded-full"></div>
                        <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                    </div>
                </div>

                {/* Main Form Card */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Program Type Selection */}
                        <div className="group">
                            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                <span className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">1</span>
                                Select Program Type
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setProgramType("UG")}
                                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${programType === "UG"
                                        ? "border-teal-500 bg-gradient-to-br from-teal-50 to-cyan-50 shadow-lg"
                                        : "border-gray-200 bg-white hover:border-teal-300 hover:shadow-md"
                                        }`}
                                >
                                    {programType === "UG" && (
                                        <FiCheckCircle className="absolute top-3 right-3 w-6 h-6 text-teal-500" />
                                    )}
                                    <div className="text-4xl mb-2">🎓</div>
                                    <h3 className="font-bold text-lg text-gray-800">UG</h3>
                                    <p className="text-sm text-gray-600">Under Graduate</p>
                                    <p className="text-xs text-gray-500 mt-2">Years: I - IV</p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setProgramType("PG")}
                                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${programType === "PG"
                                        ? "border-cyan-500 bg-gradient-to-br from-cyan-50 to-blue-50 shadow-lg"
                                        : "border-gray-200 bg-white hover:border-cyan-300 hover:shadow-md"
                                        }`}
                                >
                                    {programType === "PG" && (
                                        <FiCheckCircle className="absolute top-3 right-3 w-6 h-6 text-cyan-500" />
                                    )}
                                    <div className="text-4xl mb-2">🎯</div>
                                    <h3 className="font-bold text-lg text-gray-800">PG</h3>
                                    <p className="text-sm text-gray-600">Post Graduate</p>
                                    <p className="text-xs text-gray-500 mt-2">Years: I - II</p>
                                </button>
                            </div>
                        </div>

                        {/* Year Selection */}
                        {programType && (
                            <div className="animate-slide-down">
                                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                    <span className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">2</span>
                                    Select Year
                                </label>
                                <div className={`grid ${programType === "UG" ? "grid-cols-4" : "grid-cols-2"} gap-3`}>
                                    {getYearOptions().map((yearOption) => (
                                        <button
                                            key={yearOption}
                                            type="button"
                                            onClick={() => setYear(yearOption)}
                                            className={`p-4 rounded-xl border-2 font-bold text-lg transition-all duration-300 transform hover:scale-105 ${year === yearOption
                                                ? "border-teal-500 bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-lg"
                                                : "border-gray-200 bg-white text-gray-700 hover:border-teal-300 hover:shadow-md"
                                                }`}
                                        >
                                            Year {yearOption}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Semester Selection */}
                        {year && (
                            <div className="animate-slide-down">
                                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                    <span className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">3</span>
                                    Select Semester
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    {getSemesterOptions().map((sem) => (
                                        <button
                                            key={sem}
                                            type="button"
                                            onClick={() => setSemester(sem)}
                                            className={`relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${semester === sem
                                                ? "border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg"
                                                : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-md"
                                                }`}
                                        >
                                            {semester === sem && (
                                                <FiCheckCircle className="absolute top-3 right-3 w-6 h-6 text-purple-500" />
                                            )}
                                            <div className="text-4xl mb-2">
                                                {sem === "I" || sem === "III" || sem === "V" || sem === "VII" ? "📅" : "📆"}
                                            </div>
                                            <h3 className="font-bold text-lg text-gray-800">Semester {sem}</h3>
                                            <p className="text-sm text-gray-600">
                                                {sem === "I" ? "First" :
                                                    sem === "II" ? "Second" :
                                                        sem === "III" ? "Third" :
                                                            sem === "IV" ? "Fourth" :
                                                                sem === "V" ? "Fifth" :
                                                                    sem === "VI" ? "Sixth" :
                                                                        sem === "VII" ? "Seventh" : "Eighth"} Semester
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Course Name Input */}
                        {semester && (
                            <div className="animate-slide-down">
                                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                    <span className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">4</span>
                                    Course Name
                                </label>
                                <input
                                    type="text"
                                    value={courseName}
                                    onChange={(e) => setCourseName(e.target.value)}
                                    placeholder="e.g., Computer Fundamentals, Database Management, Software Engineering"
                                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors text-lg"
                                />
                            </div>
                        )}

                        {/* PDF Upload */}
                        {courseName && (
                            <div className="animate-slide-down">
                                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                    <span className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">5</span>
                                    Upload PDF File
                                </label>

                                {file ? (
                                    <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-6">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setFile(null);
                                                const fileInput = document.getElementById("pdf-upload");
                                                if (fileInput) fileInput.value = "";
                                            }}
                                            className="absolute top-4 right-4 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
                                        >
                                            <FiX className="w-5 h-5" />
                                        </button>

                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                                                <FiFileText className="w-8 h-8 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-gray-800 text-lg">{file.name}</p>
                                                <p className="text-sm text-gray-600">
                                                    {(file.size / 1024).toFixed(2)} KB
                                                </p>
                                                <div className="mt-2 flex items-center gap-2">
                                                    <FiCheckCircle className="w-4 h-4 text-green-600" />
                                                    <span className="text-sm text-green-600 font-semibold">Ready to upload</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                        className={`relative border-3 border-dashed rounded-2xl p-12 transition-all duration-300 ${dragActive
                                            ? "border-teal-500 bg-teal-50 scale-105"
                                            : "border-gray-300 bg-gradient-to-br from-gray-50 to-white hover:border-teal-400 hover:bg-teal-50"
                                            }`}
                                    >
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={handleFileChange}
                                            className="hidden"
                                            id="pdf-upload"
                                        />
                                        <label htmlFor="pdf-upload" className="cursor-pointer block text-center">
                                            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl flex items-center justify-center mb-4 shadow-xl transform hover:scale-110 transition-transform">
                                                <FiUploadCloud className="w-10 h-10 text-white" />
                                            </div>
                                            <p className="text-xl font-bold text-gray-800 mb-2">
                                                Drop your PDF here or click to browse
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Maximum file size: 10MB
                                            </p>
                                        </label>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Submit Button */}
                        {file && (
                            <div className="animate-slide-down pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-5 bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-3">
                                            <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Uploading Course...
                                        </span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            <FiUploadCloud className="w-6 h-6" />
                                            Upload Diploma Course
                                        </span>
                                    )}
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>

            <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-down {
          animation: slide-down 0.4s ease-out;
        }
      `}</style>
        </div>
    );
}
