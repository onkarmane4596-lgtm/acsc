"use client";

import { useState } from "react";
import {
    FileCheck,
    Download,
    Eye,
    ChevronRight,
    LayoutDashboard,
    ClipboardCheck
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";

export default function ActionTakenReportContent() {
    const [activeTab, setActiveTab] = useState("reports");

    const TABS = [
        { id: "reports", label: "Action Taken Reports", icon: <ClipboardCheck size={18} /> },
    ];

    const reports = [
        {
            year: "2023-24",
            title: "Action Taken Report on Stakeholder Feedback",
            date: "May 15, 2024",
            desc: "Comprehensive report on actions taken based on feedback from Students, Teachers, Alumni and Employers.",
            link: "#"
        },
        {
            year: "2022-23",
            title: "Action Taken Report on Stakeholder Feedback",
            date: "June 10, 2023",
            desc: "Details of curriculum enrichment and infrastructure upgrades implemented post-feedback analysis.",
            link: "#"
        },
        {
            year: "2021-22",
            title: "Action Taken Report on Stakeholder Feedback",
            date: "May 20, 2022",
            desc: "Report highlighting the digital initiatives and policy changes driven by stakeholder suggestions.",
            link: "#"
        },
        {
            year: "2020-21",
            title: "Action Taken Report on Stakeholder Feedback",
            date: "June 05, 2021",
            desc: "Actions taken to support online learning and student welfare during the academic year.",
            link: "#"
        },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Topbar />
            <Header />
            <Navbar />

            <main className="flex-grow pb-12 relative z-10">
                {/* HEADER */}
                <div className="relative overflow-hidden bg-[#234E70] py-10">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] via-transparent to-[#0097B2]"></div>
                        <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
                            Action Taken Report
                        </h1>
                        <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
                            Implementation of Feedback for Quality Sustenance & Enhancement
                        </p>
                        <div className="flex items-center justify-center gap-4 mt-4">
                            <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
                            <div className="h-1.5 w-24 bg-[#FFAE50] rounded-full shadow-[0_0_15px_rgba(255,174,80,0.5)]"></div>
                            <div className="h-1 w-12 bg-[#FFAE50]/50 rounded-full"></div>
                        </div>
                    </div>

                    {/* Decorative abstract shape */}
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0097B2]/20 blur-[100px] rounded-full"></div>
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#234E70]/50 blur-[100px] rounded-full"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* SIDEBAR */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
                            <div className="flex flex-col gap-1.5">
                                {TABS.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`
                                            w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 group/item
                                            ${activeTab === tab.id
                                                ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-cyan-900/20 ring-1 ring-white/20"
                                                : "text-slate-500 hover:bg-slate-50 hover:text-[#234E70]"
                                            }
                                        `}
                                    >
                                        <span className={`transition-all duration-300 ${activeTab === tab.id ? "text-[#FFAE50]" : "text-slate-400 group-hover/item:text-[#0097B2]"}`}>
                                            {tab.icon}
                                        </span>
                                        <span className="flex-grow">{tab.label}</span>
                                        {activeTab === tab.id && (
                                            <div className="w-1.5 h-1.5 bg-[#FFAE50] rounded-full animate-pulse shadow-[0_0_8px_#FFAE50]"></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CONTENT AREA */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-3xl shadow-xl p-8 min-h-[600px] border border-gray-100 relative overflow-hidden">

                            {/* Decorative Background Element */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0097B2]/5 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>

                            <div className="relative z-10 animate-fade-in-up">
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold text-[#234E70] mb-4 flex items-center gap-2">
                                        <ClipboardCheck className="text-[#0097B2]" />
                                        Annual Reports
                                    </h2>
                                    <p className="text-slate-600 leading-relaxed">
                                        The Action Taken Report (ATR) is a crucial document that outlines the remedial measures and quality enhancement initiatives undertaken by the institution based on the analysis of stakeholder feedback.
                                    </p>
                                </div>

                                <div className="grid gap-6">
                                    {reports.map((report, idx) => (
                                        <div
                                            key={idx}
                                            className="group relative bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-[#0097B2]/30 transition-all duration-300"
                                        >
                                            <div className="flex flex-col md:flex-row gap-6">
                                                <div className="flex-shrink-0 w-16 h-16 bg-blue-50 text-[#0097B2] rounded-2xl flex flex-col items-center justify-center font-bold border border-blue-100 group-hover:scale-110 transition-transform">
                                                    <span className="text-xs text-blue-400 font-medium">YEAR</span>
                                                    <span className="text-sm">{report.year.split('-')[0]}</span>
                                                    <span className="text-xs">-{report.year.split('-')[1]}</span>
                                                </div>

                                                <div className="flex-grow">
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                                        <h3 className="text-xl font-bold text-[#234E70] group-hover:text-[#0097B2] transition-colors">
                                                            {report.title}
                                                        </h3>
                                                        <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                                                            {report.date}
                                                        </span>
                                                    </div>

                                                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                                                        {report.desc}
                                                    </p>

                                                    <div className="flex items-center gap-3">
                                                        <a
                                                            href={report.link}
                                                            className="flex items-center gap-2 px-4 py-2 bg-[#234E70] text-white rounded-lg text-sm font-semibold shadow-md hover:bg-[#0097B2] hover:shadow-lg transition-all"
                                                        >
                                                            <Eye size={16} />
                                                            View Report
                                                        </a>
                                                        <a
                                                            href={report.link}
                                                            className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-semibold border border-slate-200 hover:bg-slate-100 hover:text-[#234E70] transition-all"
                                                        >
                                                            <Download size={16} />
                                                            Download
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
