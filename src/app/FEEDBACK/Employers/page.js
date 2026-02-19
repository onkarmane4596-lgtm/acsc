"use client";

import { useState } from "react";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function EmployerFeedback() {
    const [formData, setFormData] = useState({
        academic_year: "",
        employer_name: "",
        designation: "",
        organization: "",
        mobile: "",
        email: "",
        address: "",
        q1_knowledge_base: "",
        q2_relevant_skills: "",
        q3_innovative_thinking: "",
        q4_relevant_technology: "",
        q5_emphasis_on_values: "",
        q6_professional_ethics: "",
        q7_competency_level: "",
        q8_organizational_contribution: "",
        suggestions: "",
    });

    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");

        const requiredRadios = [
            "q1_knowledge_base",
            "q2_relevant_skills",
            "q3_innovative_thinking",
            "q4_relevant_technology",
            "q5_emphasis_on_values",
            "q6_professional_ethics",
            "q7_competency_level",
            "q8_organizational_contribution"
        ];

        for (const field of requiredRadios) {
            if (!formData[field]) {
                alert("Please answer all rating questions.");
                setStatus("idle");
                return;
            }
        }

        try {
            const res = await fetch("/api/feedback/employers", {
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
                        <h2 className="text-2xl font-bold text-[#234E70] mb-2">Thank You!</h2>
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
        "Excellent",
        "Good",
        "Satisfactory",
        "Unsatisfactory"
    ];

    const getLikertColor = (option) => {
        switch (option) {
            case "Excellent": return "bg-green-500 text-white border-green-500 shadow-green-200";
            case "Good": return "bg-teal-400 text-white border-teal-400 shadow-teal-200";
            case "Satisfactory": return "bg-yellow-400 text-white border-yellow-400 shadow-yellow-200";
            case "Unsatisfactory": return "bg-red-500 text-white border-red-500 shadow-red-200";
            default: return "bg-white text-gray-600 border-gray-200 hover:border-gray-300";
        }
    };

    const questions = [
        { id: "q1_knowledge_base", question: "1. Knowledge base proposed to be created by the curriculum" },
        { id: "q2_relevant_skills", question: "2. Relevant skills incorporated in the curriculum" },
        { id: "q3_innovative_thinking", question: "3. Emphasis on innovative thinking" },
        { id: "q4_relevant_technology", question: "4. Use of relevant technology taught by the curriculum" },
        { id: "q5_emphasis_on_values", question: "5. Emphasis on values" },
        { id: "q6_professional_ethics", question: "6. Development of professional ethics targeted by the curriculum" },
        { id: "q7_competency_level", question: "7. Level of competency in the relevant field that the curriculum can create in the student" },
        { id: "q8_organizational_contribution", question: "8. Ability to contribute to the goal of the organization" }
    ];

    return (
        <div className="min-h-screen flex flex-col font-['Poppins'] bg-[#f8fafc] relative selection:bg-[#0097B2] selection:text-white">
            <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23234E70' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            <div className="relative z-50">
                <Topbar />
                <Header />
                <Navbar />
            </div>

            <section className="relative z-10 pt-10 pb-14 md:pt-14 md:pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1e405f] via-[#234E70] to-[#0097B2]"></div>
                <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")` }}></div>
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-[#0097B2] blur-[100px] opacity-30 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#ffa500] blur-[100px] opacity-20"></div>

                <div className="relative max-w-5xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
                        Employers Feedback <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4fd1c5] to-[#81e6d9]">on Curriculum</span>
                    </h1>
                </div>
            </section>

            <div className="relative z-20 max-w-4xl mx-auto w-full px-4 -mt-16 mb-20">
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-100">
                    <div className="h-2 bg-gradient-to-r from-[#ff9a9e] via-[#fad0c4] to-[#fad0c4]"></div>

                    <div className="p-8 md:p-12 space-y-12">
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#e0f2f1] text-[#00695c] flex items-center justify-center font-bold text-lg shadow-inner">1</div>
                                <h3 className="text-2xl font-bold text-gray-800">Employer Details</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="relative z-0 w-full group md:col-span-2 mb-2">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#0097B2] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <select
                                        name="academic_year"
                                        id="academic_year"
                                        className="block py-4 pl-12 pr-4 w-full text-lg text-gray-900 bg-gray-50/50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-[#0097B2]/20 focus:border-[#0097B2] focus:bg-white transition-all cursor-pointer shadow-sm hover:shadow-md"
                                        required
                                        value={formData.academic_year}
                                        onChange={handleChange}
                                    >
                                        <option value="" disabled hidden>Select Academic Year</option>
                                        <option value="2027-28">2027-28</option>
                                        <option value="2026-27">2026-27</option>
                                        <option value="2025-26">2025-26</option>
                                        <option value="2024-25">2024-25</option>
                                        <option value="2023-24">2023-24</option>
                                        <option value="2022-23">2022-23</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                    <label htmlFor="academic_year" className="absolute text-sm text-[#0097B2] font-bold duration-300 transform -translate-y-9 scale-90 top-3 z-10 origin-[0] bg-white px-2 rounded-full shadow-sm border border-gray-100">
                                        Academic Year <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative z-0 w-full group">
                                    <input type="text" name="employer_name" id="employer_name"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.employer_name} onChange={handleChange} />
                                    <label htmlFor="employer_name" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Name of the Employer <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative z-0 w-full group">
                                    <input type="text" name="designation" id="designation"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.designation} onChange={handleChange} />
                                    <label htmlFor="designation" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Designation <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative z-0 w-full group">
                                    <input type="text" name="organization" id="organization"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.organization} onChange={handleChange} />
                                    <label htmlFor="organization" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Name of the Organization <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative z-0 w-full group">
                                    <input type="tel" name="mobile" id="mobile"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.mobile} onChange={handleChange} />
                                    <label htmlFor="mobile" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Mobile Number <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative z-0 w-full group">
                                    <input type="email" name="email" id="email"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.email} onChange={handleChange} />
                                    <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Email ID <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative z-0 w-full group md:col-span-2">
                                    <input type="text" name="address" id="address"
                                        className="block py-3 px-0 w-full text-base text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#0097B2] peer"
                                        placeholder=" " required value={formData.address} onChange={handleChange} />
                                    <label htmlFor="address" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#0097B2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                        Address <span className="text-red-500">*</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        <div className="space-y-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#ede7f6] text-[#5e35b1] flex items-center justify-center font-bold text-lg shadow-inner">2</div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800">Feedback Questions</h3>
                                    <p className="text-sm text-gray-500">Please rate the following parameters.</p>
                                </div>
                            </div>

                            {questions.map((q, index) => (
                                <div key={q.id} className="group">
                                    <div className="flex items-baseline gap-2 mb-3">
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-800 group-hover:text-[#0097B2] transition-colors">{q.question} <span className="text-red-500">*</span></h4>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 ml-0 md:ml-8">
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
                                                <div className="text-lg font-bold mb-1">
                                                    {option === "Excellent" && "🌟"}
                                                    {option === "Good" && "👍"}
                                                    {option === "Satisfactory" && "🆗"}
                                                    {option === "Unsatisfactory" && "👎"}
                                                </div>
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-center">{option}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                            <label className="block text-base font-bold text-[#234E70] mb-2">
                                Any other suggestions:
                            </label>
                            <textarea
                                name="suggestions"
                                rows="3"
                                value={formData.suggestions}
                                onChange={handleChange}
                                className="w-full bg-white border border-blue-200 rounded-xl px-4 py-3 focus:border-[#0097B2] focus:ring-4 focus:ring-[#0097B2]/10 outline-none transition-all placeholder-blue-300 text-gray-700 font-medium"
                                placeholder="Type your suggestions here..."
                            ></textarea>
                        </div>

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
            <Footer />
        </div>
    );
}
