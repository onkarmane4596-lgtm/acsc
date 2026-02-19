"use client";

import { useState } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function StudentCurriculumFeedback() {
    const [formData, setFormData] = useState({

        academic_year: "",
        email: "",
        student_name: "",
        mobile: "",
        address: "",
        class_name: "",
        prn_number: "",
        department: "",
        q1_syllabus_completion: "",
        q2_employment_usefulness: "",
        q3_personality_development: "",
        q4_global_competency: "",
        q5_social_responsibility: "",
        q6_gender_equity: "",
        q7_elective_flexibility: "",
        q8_higher_studies: "",
        q9_action_plans: "",
        q10_regional_needs: "",
        suggestions: "",
    });

    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleDepartmentChange = (e) => {
        // For single select behavior even if UI looked like checkbox in original form
        setFormData((prev) => ({ ...prev, department: e.target.value }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");

        // validation for radio buttons
        const requiredRadios = [
            "q1_syllabus_completion", "q2_employment_usefulness", "q3_personality_development",
            "q4_global_competency", "q5_social_responsibility", "q6_gender_equity",
            "q7_elective_flexibility", "q8_higher_studies", "q9_action_plans", "q10_regional_needs"
        ];

        for (const field of requiredRadios) {
            if (!formData[field]) {
                alert("Please answer all rating questions.");
                setStatus("idle");
                return;
            }
        }

        try {
            const res = await fetch("/api/feedback/student-curriculum", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("success");
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="min-h-screen flex flex-col bg-gray-50 font-['Poppins']">
                <Topbar />
                <Header />
                <Navbar />
                <div className="flex-grow flex items-center justify-center p-6">
                    <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-lg w-full border-t-8 border-[#0097B2]">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-[#234E70] mb-2">Thank You! / धन्यवाद!</h2>
                        <p className="text-gray-600 mb-6">
                            Your feedback has been recorded successfully.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-6 py-2 bg-[#234E70] text-white rounded-lg hover:bg-[#1a3b55] transition"
                        >
                            Submit Another Response
                        </button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const likertOptions = [
        "Strongly Agree",
        "Agree",
        "Not Sure",
        "Disagree",
        "Strongly Disagree"
    ];

    // Color mapping for Likert options
    const getLikertColor = (option) => {
        switch (option) {
            case "Strongly Agree": return "bg-green-500 text-white border-green-500 shadow-green-200";
            case "Agree": return "bg-teal-400 text-white border-teal-400 shadow-teal-200";
            case "Not Sure": return "bg-yellow-400 text-white border-yellow-400 shadow-yellow-200";
            case "Disagree": return "bg-orange-400 text-white border-orange-400 shadow-orange-200";
            case "Strongly Disagree": return "bg-red-500 text-white border-red-500 shadow-red-200";
            default: return "bg-white text-gray-600 border-gray-200 hover:border-gray-300";
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-['Poppins'] bg-[#f8fafc] relative selection:bg-[#0097B2] selection:text-white">
            {/* Background Pattern */}
            <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23234E70' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            <div className="relative z-50">
                <Topbar />
                <Header />
                <Navbar />
            </div>

            {/* ===== Hero Section with Glassmorphism ===== */}
            <section className="relative z-10 pt-10 pb-14 md:pt-16 md:pb-18 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1e405f] via-[#234E70] to-[#0097B2]"></div>
                <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")` }}></div>
                {/* Abstract Shapes */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-[#0097B2] blur-[100px] opacity-30 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#ffa500] blur-[100px] opacity-20"></div>

                <div className="relative max-w-5xl mx-auto px-4 text-center">
                    {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs font-semibold tracking-wider mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        ACADEMIC YEAR 2024-25
                    </div> */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
                        Student About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4fd1c5] to-[#81e6d9]">Curriculum</span>
                    </h1>
                    <h2 className="text-xl md:text-2xl text-white/90 font-['Noto_Sans_Devanagari'] font-light mb-8">
                        (अभ्यासक्रमाविषयी विद्यार्थ्यांचा अभिप्राय)
                    </h2>
                    {/* <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 transform hover:scale-[1.01] transition-transform duration-500">
                        <p className="text-white/95 text-sm md:text-base leading-relaxed">
                            Designed to seek feedback from you to strengthen the quality of teaching-learning environment and to improve the curriculum. The information provided by you will be kept confidential.
                        </p>
                    </div> */}
                </div>
            </section>

            <div className="relative z-20 max-w-4xl mx-auto w-full px-4 -mt-16 mb-20">
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-100">

                    {/* Header Strip */}
                    <div className="h-2 bg-gradient-to-r from-[#ff9a9e] via-[#fad0c4] to-[#fad0c4]"></div>

                    <div className="p-8 md:p-12 space-y-12">

                        {/* Section 1: Personal Details */}
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#e0f2f1] text-[#00695c] flex items-center justify-center font-bold text-lg shadow-inner">1</div>
                                <h3 className="text-2xl font-bold text-gray-800">Personal Details</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Academic Year Dropdown */}
                                <div className="relative z-0 w-full group md:col-span-2">
                                    <select name="academic_year" id="academic_year"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        required value={formData.academic_year} onChange={handleChange}>
                                        <option value="" disabled hidden></option>
                                        <option value="2024-25">2024-25</option>
                                        <option value="2023-24">2023-24</option>
                                        <option value="2022-23">2022-23</option>
                                    </select>
                                    <label htmlFor="academic_year" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Academic Year (शैक्षणिक वर्ष) <span className="text-red-500">*</span>
                                    </label>
                                </div>
                                {/* Floating Label Input: Email */}
                                <div className="relative z-0 w-full group">
                                    <input type="email" name="email" id="email"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.email} onChange={handleChange} />
                                    <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Email address <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                {/* Floating Label Input: Name */}
                                <div className="relative z-0 w-full group">
                                    <input type="text" name="student_name" id="student_name"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.student_name} onChange={handleChange} />
                                    <label htmlFor="student_name" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Full Name (विद्यार्थ्याचे पूर्ण नाव) <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                {/* Floating Label Input: Mobile */}
                                <div className="relative z-0 w-full group">
                                    <input type="tel" name="mobile" id="mobile"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.mobile} onChange={handleChange} />
                                    <label htmlFor="mobile" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Mobile No. (भ्रमणध्वनी क्रमांक) <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                {/* Class Dropdown (Custom Style) */}
                                <div className="relative z-0 w-full group">
                                    <select name="class_name" id="class_name"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        required value={formData.class_name} onChange={handleChange}>
                                        <option value="" disabled hidden></option>
                                        <option value="B.A. I">B.A. I</option>
                                        <option value="B.A. II">B.A. II</option>
                                        <option value="B.A. III">B.A. III</option>
                                        <option value="B.Com. I">B.Com. I</option>
                                        <option value="B.Com. II">B.Com. II</option>
                                        <option value="B.Com. III">B.Com. III</option>
                                        <option value="B.Sc. I">B.Sc. I</option>
                                        <option value="B.Sc. II">B.Sc. II</option>
                                        <option value="B.Sc. III">B.Sc. III</option>
                                    </select>
                                    <label htmlFor="class_name" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Class (वर्ग) <span className="text-red-500">*</span>
                                    </label>
                                </div>
                            </div>

                            {/* Full Width Address */}
                            <div className="relative z-0 w-full group">
                                <textarea name="address" id="address" rows="1"
                                    className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer resize-none"
                                    placeholder=" " required value={formData.address} onChange={handleChange}></textarea>
                                <label htmlFor="address" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    Address (पत्ता) <span className="text-red-500">*</span>
                                </label>
                            </div>

                            {/* PRN */}
                            <div className="relative z-0 w-full md:w-1/2 group">
                                <input type="text" name="prn_number" id="prn_number"
                                    className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                    placeholder=" " value={formData.prn_number} onChange={handleChange} />
                                <label htmlFor="prn_number" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    PRN Number (Permanent Registration Number)
                                </label>
                            </div>

                            {/* Department Selection */}
                            <div className="pt-4">
                                <p className="text-sm text-gray-500 mb-3">Department (Third Year Students Only)</p>
                                <div className="flex flex-wrap gap-2">
                                    {["Marathi", "Hindi", "English", "Sociology", "Political Science", "History", "Economics", "Commerce"].map(dept => (
                                        <label key={dept} className={`cursor-pointer px-4 py-2 rounded-lg border transition-all text-sm font-medium ${formData.department === dept
                                            ? 'bg-[#0097B2] text-white border-[#0097B2] shadow-md'
                                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                            }`}>
                                            <input type="radio" name="department" value={dept} checked={formData.department === dept} onChange={handleDepartmentChange} className="hidden" />
                                            {dept}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Section 2: Feedback Questions */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#ede7f6] text-[#5e35b1] flex items-center justify-center font-bold text-lg shadow-inner">2</div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800">Curriculum Feedback</h3>
                                    <p className="text-sm text-gray-500">Rate your experience</p>
                                </div>
                            </div>

                            {[
                                { id: "q1_syllabus_completion", question: "The syllabus is completed in time.", marathi: "(अभ्यासक्रम वेळेत पूर्ण होतो.)" },
                                { id: "q2_employment_usefulness", question: "Usefulness of syllabus in employment & entrepreneurship.", marathi: "(रोजगार आणि उद्योजकतेमध्ये अभ्यासक्रमाची उपयुक्तता)" },
                                { id: "q3_personality_development", question: "Positive role of syllabus in personality development.", marathi: "(व्यक्तिमत्व विकासात अभ्यासक्रमाची सकारात्मक भूमिका)" },
                                { id: "q4_global_competency", question: "Application of syllabus in global competency.", marathi: "(जागतिक सक्षमतेमध्ये अभ्यासक्रमाचे उपयोजन)" },
                                { id: "q5_social_responsibility", question: "Syllabus adds value of social responsibility.", marathi: "(अभ्यासक्रमात सामाजिक जबाबदारी आणि न्यायाचे मूल्य जोडले जाते)" },
                                { id: "q6_gender_equity", question: "Syllabus adds value to Gender Equity & Human Values.", marathi: "(लिंग समानता, मानवी मूल्ये आणि पर्यावरण जागरूकता)" },
                                { id: "q7_elective_flexibility", question: "Flexibility for selection of Electives.", marathi: "(विषय निवडीसाठी अधिक लवचिकता)" },
                                { id: "q8_higher_studies", question: "Usefulness of Subjects for Higher Studies.", marathi: "(उच्च शिक्षणासाठी विषयांची अधिक उपयुक्तता)" },
                                { id: "q9_action_plans", question: "Effective action plans for curriculum implementation.", marathi: "(अभ्यासक्रमाच्या प्रभावी अंमलबजावणीसाठी कृती योजना)" },
                                { id: "q10_regional_needs", question: "Curriculum is based on regional needs.", marathi: "(अभ्यासक्रम हा स्थानिक गरजांवर आधारित आहे)" },
                            ].map((q, index) => (
                                <div key={q.id} className="group">
                                    <div className="flex items-baseline gap-2 mb-3">
                                        <span className="text-sm font-bold text-gray-400">0{index + 1}.</span>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-800 group-hover:text-[#0097B2] transition-colors">{q.question} <span className="text-red-500">*</span></h4>
                                            <p className="text-sm text-gray-500 font-['Noto_Sans_Devanagari']">{q.marathi}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 ml-0 md:ml-8">
                                        {likertOptions.map((option) => (
                                            <label key={option}
                                                className={`relative flex flex-col items-center justify-center p-3 rounded-xl border cursor-pointer transition-all duration-200 ${formData[q.id] === option
                                                    ? `${getLikertColor(option)} shadow-md scale-105 ring-2 ring-offset-2 ring-transparent`
                                                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50 hover:border-gray-300'
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={q.id}
                                                    value={option}
                                                    checked={formData[q.id] === option}
                                                    onChange={handleChange}
                                                    className="hidden"
                                                />
                                                {/* Icon/Initials */}
                                                <div className="text-lg font-bold mb-1">
                                                    {option === "Strongly Agree" && "😍"}
                                                    {option === "Agree" && "🙂"}
                                                    {option === "Not Sure" && "😐"}
                                                    {option === "Disagree" && "😕"}
                                                    {option === "Strongly Disagree" && "😞"}
                                                </div>
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-center">{option}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Suggestions */}
                        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                            <label className="block text-base font-bold text-[#234E70] mb-2">
                                Start making a change! (Suggestions)
                            </label>
                            <p className="text-xs text-[#234E70]/70 font-['Noto_Sans_Devanagari'] mb-3">
                                महाविद्यालयाची एकूण कामगिरी उंचावण्यासाठी काही सूचना
                            </p>
                            <textarea
                                name="suggestions"
                                rows="3"
                                value={formData.suggestions}
                                onChange={handleChange}
                                className="w-full bg-white border border-blue-200 rounded-xl px-4 py-3 focus:border-[#0097B2] focus:ring-4 focus:ring-[#0097B2]/10 outline-none transition-all placeholder-blue-300 text-gray-700 font-medium"
                                placeholder="Type your suggestions here..."
                            ></textarea>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex items-center justify-end gap-6 pt-6">
                            <button
                                type="button"
                                onClick={() => window.location.reload()}
                                className="text-gray-500 font-medium hover:text-red-500 transition-colors text-sm"
                            >
                                Reset All
                            </button>
                            <button
                                type="submit"
                                disabled={status === "submitting"}
                                className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white text-lg font-bold py-4 px-12 rounded-2xl shadow-[0_10px_30px_rgba(35,78,112,0.3)] hover:shadow-[0_15px_35px_rgba(35,78,112,0.4)] hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-70 disabled:cursor-not-allowed group relative overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {status === "submitting" ? "Sending..." : "Submit Feedback"}
                                    {!status && (
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-[#0097B2] to-[#234E70] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </div>

                    </div>
                </form>
            </div>

            <div className="relative z-10">
                <Footer />
            </div>
        </div>
    );
}
