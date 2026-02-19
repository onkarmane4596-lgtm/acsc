"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import {
    Info,
    Users,
    Award,
    BookOpen,
    Image,
    Layers,
    Mic,
    Calendar,
    ArrowRight,
    Search,
    ChevronLeft,
    ChevronRight,
    FileText,
    ExternalLink
} from "lucide-react";

export default function DepartmentView() {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const [deptInfo, setDeptInfo] = useState(null);
    const [activeTab, setActiveTab] = useState("about");
    const [contentData, setContentData] = useState(null);
    const [loading, setLoading] = useState(false);

    // Slider State
    const [currentSlide, setCurrentSlide] = useState(0);

    // FETCH DEPT INFO
    useEffect(() => {
        if (id) {
            fetch(`/api/web/department-data?dept_id=${id}&section=info`)
                .then(res => res.json())
                .then(data => setDeptInfo(data))
                .catch(err => console.error("Info Fetch Error:", err));
        }
    }, [id]);

    // FETCH CONTENT ON TAB CHANGE
    useEffect(() => {
        if (id && activeTab) {
            setLoading(true);
            fetch(`/api/web/department-data?dept_id=${id}&section=${activeTab}`)
                .then(res => res.json())
                .then(data => {
                    setContentData(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Content Fetch Error:", err);
                    setLoading(false);
                });
        }
    }, [id, activeTab]);

    // AUTO SLIDER LOGIC
    useEffect(() => {
        if (activeTab === "about" && contentData?.images?.length > 1) {
            const interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % contentData.images.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [activeTab, contentData]);

    const nextSlide = () => {
        if (contentData?.images?.length) {
            setCurrentSlide((prev) => (prev + 1) % contentData.images.length);
        }
    };

    const prevSlide = () => {
        if (contentData?.images?.length) {
            setCurrentSlide((prev) => (prev === 0 ? contentData.images.length - 1 : prev - 1));
        }
    };

    const TABS = [
        { id: "about", label: "About Department", icon: <Info size={18} /> },
        { id: "faculty", label: "Faculty", icon: <Users size={18} /> },
        { id: "research_advisory", label: "Research Advisory Committee", icon: <Award size={18} /> },
        { id: "industrial_advisory", label: "Industrial Advisory Committee", icon: <Award size={18} /> },
        { id: "research_projects", label: "Research Project & Publication", icon: <BookOpen size={18} /> },
        { id: "achievements", label: "Achievements", icon: <Award size={18} /> },
        { id: "gallery", label: "Photo Gallery", icon: <Image size={18} /> },
        { id: "syllabus", label: "Syllabus & Workload", icon: <BookOpen size={18} /> },
        { id: "calendar", label: "Academic Calendar", icon: <Calendar size={18} /> },
        { id: "phd", label: "Ph.D Candidates", icon: <Users size={18} /> },
        { id: "workshops", label: "Workshops & Conferences", icon: <Mic size={18} /> },
        { id: "student_activities", label: "Student Centric Activities", icon: <Users size={18} /> },
        { id: "extension", label: "Extension & Best Practices", icon: <Award size={18} /> },
        { id: "mou", label: "MoU / Linkages", icon: <Layers size={18} /> },
        { id: "placement_education", label: "Placement & Higher Education", icon: <Award size={18} /> },
        { id: "placed_students_details", label: "Our Placed Students", icon: <Users size={18} /> },
    ];

    if (!id) return <div className="p-10 text-center">Invalid Department ID</div>;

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

                    <div className="max-w-7xl mx-auto px-2 relative z-10 text-center">

                        <h1 className="text-4xl md:text-4xl font-black text-white uppercase tracking-tighter mb-3">
                            {deptInfo ? deptInfo.depart_name : "Loading..."}
                        </h1>
                        <div className="flex items-center justify-center gap-4">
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

                    {/* SIDEBAR (Reference Style) */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sticky top-24 border border-white/50 ring-1 ring-black/5">
                            <div className="flex flex-col gap-1.5">
                                {TABS.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => { setActiveTab(tab.id); setCurrentSlide(0); }}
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

                            {/* Loader */}
                            {loading && (
                                <div className="absolute inset-0 bg-white/90 z-20 flex justify-center items-center backdrop-blur-sm">
                                    <div className="w-12 h-12 border-4 border-[#0097B2] border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            )}

                            {!loading && contentData && (
                                <div className="animate-fade-in-up relative z-10">
                                    {/* ABOUT VIEW */}
                                    {activeTab === "about" && (
                                        <div className="space-y-10">
                                            <div>
                                                <h2 className="text-3xl font-bold text-[#234E70] mb-2">
                                                    About Department

                                                </h2>
                                                <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">
                                                    Overview & Information
                                                </p>
                                            </div>

                                            {/* IMAGE SLIDER */}
                                            {contentData.images && contentData.images.length > 0 && (
                                                <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl mb-8 group bg-gray-100 ring-1 ring-gray-900/5">
                                                    {contentData.images.map((img, idx) => (
                                                        <div
                                                            key={idx}
                                                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                                                        >
                                                            <img src={img.image_path} alt={img.caption || "Slide"} className="w-full h-full object-cover" />
                                                            {img.caption && (
                                                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 pt-24 text-white">
                                                                    <p className="text-xl font-medium tracking-wide">{img.caption}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}

                                                    {/* Slider Controls */}
                                                    {contentData.images.length > 1 && (
                                                        <>
                                                            <button
                                                                onClick={prevSlide}
                                                                className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-[#FFAE50] hover:scale-110 text-white p-4 rounded-full backdrop-blur-xl transition-all opacity-0 group-hover:opacity-100 border border-white/20 shadow-2xl"
                                                            >
                                                                <ChevronLeft size={24} />
                                                            </button>
                                                            <button
                                                                onClick={nextSlide}
                                                                className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-[#FFAE50] hover:scale-110 text-white p-4 rounded-full backdrop-blur-xl transition-all opacity-0 group-hover:opacity-100 border border-white/20 shadow-2xl"
                                                            >
                                                                <ChevronRight size={24} />
                                                            </button>

                                                            {/* Dots */}
                                                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                                                                {contentData.images.map((_, idx) => (
                                                                    <button
                                                                        key={idx}
                                                                        onClick={() => setCurrentSlide(idx)}
                                                                        className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${idx === currentSlide ? "w-8 bg-[#FFAE50]" : "w-1.5 bg-white/60 hover:bg-white"}`}
                                                                    />
                                                                ))}
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            )}

                                            {contentData.text && contentData.text.length > 0 ? (
                                                <div className="grid grid-cols-1 gap-8">
                                                    {contentData.text.map((item, idx) => (
                                                        <div key={idx} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 relative overflow-hidden group">

                                                            {/* Hover Accent */}
                                                            <div className="absolute top-0 left-0 w-1 h-0 bg-[#0097B2] transition-all duration-500 group-hover:h-full"></div>

                                                            <h3 className="text-2xl font-black text-[#234E70] mb-6 flex items-center gap-4 border-b border-slate-100 pb-4 relative z-10 uppercase tracking-tight">
                                                                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 text-[#0097B2] shadow-sm transform group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                                                                    <Layers size={22} />
                                                                </span>
                                                                {item.title}
                                                            </h3>

                                                            <div
                                                                className="text-gray-600 font-medium text-lg leading-loose space-y-6 tracking-wide relative z-10 [&_*]:!text-justify [&>p]:!text-justify [&>p]:mb-6 [&>ul]:list-disc [&>ul]:pl-6 [&>ul>li]:marker:text-[#FFAE50] [&>ul>li]:pl-2 [&>ul>li]:mb-2 [&_*]:!bg-transparent"
                                                                dangerouslySetInnerHTML={{ __html: item.content }}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : null}

                                            {/* FEATURED PLACED STUDENTS ON FRONT PAGE */}
                                            {contentData.placedStudents && contentData.placedStudents.length > 0 && (
                                                <div className="mt-16 pt-16 border-t border-slate-100">
                                                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                                                        <div>
                                                            <h3 className="text-3xl font-black text-[#234E70] mb-2">Our Proud Achievers</h3>
                                                            <p className="text-[#0097B2] font-black text-xs uppercase tracking-[0.2em]">Highest Packages & Top Placements</p>
                                                        </div>
                                                        <button
                                                            onClick={() => setActiveTab("placed_students_details")}
                                                            className="flex items-center gap-2 text-sm font-black text-[#234E70] hover:text-[#0097B2] transition-colors group/btn uppercase tracking-wider"
                                                        >
                                                            View All Students <ArrowRight size={16} className="transform group-hover/btn:translate-x-1 transition-transform" />
                                                        </button>
                                                    </div>

                                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                                        {contentData.placedStudents.map((student, sIdx) => (
                                                            <div key={sIdx} className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4 group/card hover:bg-white hover:shadow-xl hover:shadow-cyan-900/5 transition-all duration-500">
                                                                <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm flex-shrink-0 border-2 border-white group-hover/card:scale-105 transition-transform duration-500">
                                                                    {student.photo_url ? (
                                                                        <img src={student.photo_url} alt={student.student_name} className="w-full h-full object-cover" />
                                                                    ) : (
                                                                        <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                                                                            <Users size={24} />
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                <div className="flex-grow min-w-0">
                                                                    <h4 className="text-sm font-black text-[#234E70] truncate group-hover/card:text-[#0097B2] transition-colors uppercase tracking-tight">{student.student_name}</h4>
                                                                    <p className="text-[10px] font-bold text-slate-400 truncate mb-1">{student.designation}</p>
                                                                    <div className="inline-block px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black border border-emerald-100/50">
                                                                        {student.package}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {(!contentData.text || contentData.text.length === 0) && (!contentData.placedStudents || contentData.placedStudents.length === 0) && (
                                                <div className="flex flex-col items-center justify-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300 gap-4">
                                                    <img src="/under-construction.svg" alt="Under Construction" className="w-64 h-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500 user-select-none pointer-events-none" />
                                                    <p className="text-gray-500 font-medium">Information Coming Soon</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* FACULTY VIEW */}
                                    {activeTab === "faculty" && (
                                        <div className="space-y-8">
                                            <div>
                                                <h2 className="text-3xl font-bold text-[#234E70] mb-2">
                                                    Faculty Members

                                                </h2>
                                                <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">
                                                    Meet our experts
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                {Array.isArray(contentData) && contentData.length > 0 ? (
                                                    contentData.map((fac, idx) => (
                                                        <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 group relative overflow-hidden">

                                                            {/* Side Accent */}
                                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0097B2] to-[#234E70] transition-all duration-300 group-hover:w-2"></div>

                                                            {/* Photo */}
                                                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-500 flex-shrink-0 relative z-10 bg-slate-50 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]">
                                                                {fac.photo ? (
                                                                    <img src={fac.photo} alt={fac.name} className="w-full h-full object-cover object-top" />
                                                                ) : (
                                                                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                                        <Users size={40} />
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Details */}
                                                            <div className="flex-grow text-center sm:text-left z-10 w-full">
                                                                <h3 className="text-xl font-bold text-[#234E70] mb-1 group-hover:text-[#0097B2] transition-colors">
                                                                    {fac.name}
                                                                </h3>

                                                                <div className="mb-3">
                                                                    <span className="inline-block bg-[#E6F3FF] text-[#0097B2] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                                                        {fac.designation}
                                                                    </span>
                                                                </div>

                                                                <p className="text-sm text-gray-600 mb-4 font-medium leading-relaxed">
                                                                    {fac.education}
                                                                </p>

                                                                <div className="pt-2 border-t border-gray-50">
                                                                    {fac.resume ? (
                                                                        <a
                                                                            href={fac.resume}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="inline-flex items-center gap-2 text-xs font-black text-white bg-gradient-to-r from-[#234E70] to-[#0097B2] px-6 py-2.5 rounded-xl shadow-lg hover:shadow-[#0097B2]/20 hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-widest"
                                                                        >
                                                                            <span>Curriculum Vitae</span>
                                                                            <FileText size={14} className="text-[#FFAE50]" />
                                                                        </a>
                                                                    ) : (
                                                                        <button
                                                                            disabled
                                                                            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 bg-slate-50 px-6 py-2.5 rounded-xl cursor-not-allowed uppercase border border-slate-100"
                                                                        >
                                                                            <span>N/A</span>
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Background Decoration */}
                                                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0097B2]/5 rounded-bl-full -mr-10 -mt-10 transition-all duration-500 group-hover:scale-150 group-hover:bg-[#0097B2]/10 pointer-events-none"></div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="col-span-2 flex flex-col items-center justify-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300 gap-4">
                                                        <img src="/under-construction.svg" alt="Under Construction" className="w-64 h-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500 user-select-none pointer-events-none" />
                                                        <p className="text-gray-500 font-medium">Faculty list coming soon.</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* GENERIC TABLE COMPONENT */}
                                    {["research_advisory", "industrial_advisory", "phd", "research_projects", "syllabus", "calendar", "workshops", "student_activities", "extension", "mou", "placement_education"].includes(activeTab) && (
                                        <div className="space-y-8">
                                            <div>
                                                <h2 className="text-3xl font-bold text-[#234E70] mb-2 capitalize">
                                                    {TABS.find(t => t.id === activeTab)?.label}

                                                </h2>
                                            </div>

                                            {contentData && contentData.length > 0 ? (
                                                <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
                                                    <table className="w-full text-left border-collapse">
                                                        <thead>
                                                            <tr className="bg-[#234E70] text-white">
                                                                <th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em] text-cyan-200/60 w-16 text-center">Sr.</th>
                                                                {/* DYNAMIC HEADERS BASED ON TAB */}
                                                                {activeTab === "research_advisory" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Name</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Organization</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Designation</th></>}
                                                                {activeTab === "industrial_advisory" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Name</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Organization</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Designation</th></>}
                                                                {activeTab === "phd" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Candidate</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Guide</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Status</th></>}
                                                                {activeTab === "research_projects" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Title</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Journal</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Authors</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Year</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Link</th></>}
                                                                {activeTab === "syllabus" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Program</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Year</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Access</th></>}
                                                                {activeTab === "calendar" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Year</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Calendar</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Time Table</th></>}
                                                                {activeTab === "workshops" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Topic</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Guest</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Date</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Report</th></>}
                                                                {activeTab === "student_activities" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Activity</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Duration</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em] text-center">Participants</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Report</th></>}
                                                                {activeTab === "extension" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Activity</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Type</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Year</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Report</th></>}
                                                                {activeTab === "mou" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">MOU Linkage</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Type</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Year</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Doc</th></>}
                                                                {activeTab === "placement_education" && <><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em]">Academic Year</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em] text-center">Higher Education</th><th className="p-5 font-bold text-[10px] uppercase tracking-[0.2em] text-center">Placed Students</th></>}
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100">
                                                            {contentData.map((row, idx) => (
                                                                <tr key={idx} className="hover:bg-slate-50 transition-colors group/row">
                                                                    <td className="p-5 text-slate-400 font-bold text-xs text-center border-r border-slate-50">{idx + 1}</td>

                                                                    {/* DYNAMIC ROWS BASED ON TAB */}
                                                                    {activeTab === "research_advisory" && <><td className="p-5 text-slate-700 font-bold">{row.name}</td><td className="p-5 text-slate-500">{row.organization}</td><td className="p-5"><span className="bg-[#234E70]/5 text-[#234E70] px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-[#234E70]/10">{row.designation}</span></td></>}
                                                                    {activeTab === "industrial_advisory" && <><td className="p-5 text-slate-700 font-bold">{row.name}</td><td className="p-5 text-slate-500">{row.organization}</td><td className="p-5"><span className="bg-[#0097B2]/5 text-[#0097B2] px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-[#0097B2]/10">{row.designation}</span></td></>}
                                                                    {activeTab === "phd" && <><td className="p-5 text-slate-700 font-bold">{row.candidate_name}</td><td className="p-5 text-slate-500">{row.guide_name}</td><td className="p-5"><span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${row.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>{row.status}</span></td></>}
                                                                    {activeTab === "research_projects" && <><td className="p-5 text-slate-700 font-bold leading-snug">{row.title}</td><td className="p-5 text-[#0097B2] italic font-medium">{row.journal}</td><td className="p-5 text-slate-500 text-xs">{row.authors}</td><td className="p-5 text-slate-500 text-xs font-bold">{row.year}</td><td className="p-5"><a href={row.link_value} target="_blank" className="text-[#0097B2] hover:text-[#234E70] transition-colors"><ExternalLink size={18} /></a></td></>}
                                                                    {activeTab === "syllabus" && <><td className="p-5 text-slate-700 font-bold">{row.program_type}</td><td className="p-5 text-slate-500 font-medium">{row.year}</td><td className="p-5"><a href={row.file_url} target="_blank" className="inline-flex items-center gap-2 text-[10px] font-black text-rose-600 bg-rose-50 px-4 py-1.5 rounded-lg border border-rose-100 hover:bg-rose-100 transition-all uppercase tracking-wider"><FileText size={14} /> PDF</a></td></>}
                                                                    {activeTab === "calendar" && <><td className="p-5 text-slate-700 font-bold">{row.year}</td><td className="p-5"><a href={row.academic_calendar_url} target="_blank" className="text-[#0097B2] hover:underline font-bold text-xs uppercase tracking-tight">View Calendar</a></td><td className="p-5"><a href={row.time_table_url} target="_blank" className="text-[#0097B2] hover:underline font-bold text-xs uppercase tracking-tight">View Time Table</a></td></>}
                                                                    {activeTab === "workshops" && <><td className="p-5 text-slate-700 font-bold leading-snug">{row.topic}</td><td className="p-5 text-slate-500">{row.guest_name}</td><td className="p-5 text-slate-400 font-bold text-[10px] whitespace-nowrap">{new Date(row.event_date).toLocaleDateString()}</td><td className="p-5"><a href={row.pdf_url} target="_blank" className="text-rose-600 hover:scale-110 transition-transform inline-block"><FileText size={20} /></a></td></>}
                                                                    {activeTab === "student_activities" && <><td className="p-5 text-slate-700 font-bold">{row.activity_name}</td><td className="p-5 text-slate-500 font-medium">{row.date_duration}</td><td className="p-5 text-slate-500 text-center font-bold px-4"><span className="bg-slate-100 px-3 py-1 rounded-full">{row.participants_count}</span></td><td className="p-5">{row.pdf_url && <a href={row.pdf_url} target="_blank" className="text-rose-600 hover:scale-110 transition-transform inline-block"><FileText size={20} /></a>}</td></>}
                                                                    {activeTab === "extension" && <><td className="p-5 text-slate-700 font-bold">{row.activity_name}</td><td className="p-5 text-slate-500">{row.activity_type}</td><td className="p-5 text-slate-400 font-bold text-xs">{row.academic_year}</td><td className="p-5">{row.pdf_url && <a href={row.pdf_url} target="_blank" className="text-rose-600 hover:scale-110 transition-transform inline-block"><FileText size={20} /></a>}</td></>}
                                                                    {activeTab === "mou" && <><td className="p-5 text-slate-700 font-bold">{row.activity_name}</td><td className="p-5 text-slate-500">{row.activity_type}</td><td className="p-5 text-slate-400 font-bold text-xs">{row.academic_year}</td><td className="p-5">{row.pdf_url && <a href={row.pdf_url} target="_blank" className="text-slate-600 hover:scale-110 transition-transform inline-block"><FileText size={20} /></a>}</td></>}
                                                                    {activeTab === "placement_education" && <><td className="p-5 text-slate-700 font-bold">{row.academic_year}</td><td className="p-5 text-slate-500 text-center font-bold px-4"><span className="bg-blue-50 text-[#234E70] px-4 py-1 rounded-full">{row.higher_education_count}</span></td><td className="p-5 text-slate-500 text-center font-bold px-4"><span className="bg-cyan-50 text-[#0097B2] px-4 py-1 rounded-full">{row.placement_count}</span></td></>}
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300 gap-4">
                                                    <img src="/under-construction.svg" alt="Under Construction" className="w-64 h-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500 user-select-none pointer-events-none" />
                                                    <p className="text-gray-500 font-medium">Data coming soon.</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* PLACED STUDENTS GRID */}
                                    {activeTab === "placed_students_details" && (
                                        <div className="space-y-8">
                                            <div>
                                                <h2 className="text-3xl font-bold text-[#234E70] mb-2">Our Placed Students</h2>
                                                <p className="text-[#0097B2] font-medium tracking-wide uppercase text-sm">Proud moments of our alumni</p>
                                            </div>
                                            {Array.isArray(contentData) && contentData.length > 0 ? (
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                                    {contentData.map((student, idx) => (
                                                        <div key={idx} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all duration-500 relative flex flex-col">
                                                            <div className="h-56 relative overflow-hidden bg-slate-50">
                                                                {student.photo_url ? (
                                                                    <img src={student.photo_url} alt={student.student_name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                                ) : (
                                                                    <div className="w-full h-full flex items-center justify-center text-slate-200">
                                                                        <Users size={64} />
                                                                    </div>
                                                                )}
                                                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm text-[10px] font-black text-[#0097B2] uppercase tracking-wider">
                                                                    {student.academic_year}
                                                                </div>
                                                            </div>
                                                            <div className="p-6 flex-grow flex flex-col justify-between">
                                                                <div>
                                                                    <h3 className="text-xl font-bold text-[#234E70] mb-1 group-hover:text-[#0097B2] transition-colors">{student.student_name}</h3>
                                                                    <p className="text-[#0097B2] font-black text-[10px] uppercase tracking-widest mb-4">{student.designation}</p>
                                                                </div>

                                                                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                                                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-tighter">PACKAGE</span>
                                                                    <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg font-black text-sm border border-emerald-100">{student.package}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300 gap-4">
                                                    <img src="/under-construction.svg" alt="Under Construction" className="w-64 h-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500 user-select-none pointer-events-none" />
                                                    <p className="text-gray-500 font-medium">Student profiles coming soon.</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* GALLERY GRID */}
                                    {activeTab === "gallery" && (
                                        <div className="space-y-8">
                                            <div>
                                                <h2 className="text-3xl font-bold text-[#234E70] mb-2">Photo Gallery</h2>
                                            </div>
                                            {Array.isArray(contentData) && contentData.length > 0 ? (
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    {contentData.map((img, idx) => (
                                                        <div key={idx} className="aspect-square bg-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group relative">
                                                            <img src={img.image_path} alt={img.caption || "Gallery Image"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                            {img.caption && (
                                                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                                    <p className="text-sm font-medium">{img.caption}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300 gap-4">
                                                    <img src="/under-construction.svg" alt="Under Construction" className="w-64 h-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500 user-select-none pointer-events-none" />
                                                    <p className="text-gray-500 font-medium">Photos coming soon.</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* ACHIEVEMENTS LIST */}
                                    {activeTab === "achievements" && (
                                        <div className="space-y-12">
                                            {/* Staff Achievements */}
                                            <div>
                                                <h3 className="text-2xl font-black text-[#234E70] mb-6 flex items-center gap-3 uppercase tracking-tight">
                                                    <span className="bg-gradient-to-br from-[#E6F3FF] to-slate-50 p-3 rounded-2xl text-[#0097B2] shadow-sm border border-[#E6F3FF]">
                                                        <Award size={24} />
                                                    </span>
                                                    Staff Achievements
                                                </h3>
                                                {contentData?.staff?.length > 0 ? (
                                                    <div className="grid grid-cols-1 gap-4">
                                                        {contentData.staff.map((item, idx) => (
                                                            <div key={idx} className="bg-white border border-slate-100 p-6 shadow-sm rounded-2xl flex justify-between items-center group/item hover:shadow-xl hover:border-[#0097B2]/30 transition-all duration-500 relative overflow-hidden">
                                                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0097B2] opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                                                                <p className="text-slate-700 font-bold text-lg leading-snug">{item.title}</p>
                                                                {item.read_more_value && (
                                                                    <a href={item.read_more_value} target="_blank" className="text-white bg-[#234E70] hover:bg-[#0097B2] whitespace-nowrap px-6 py-2 rounded-xl shadow-lg font-black text-xs uppercase tracking-widest transition-all">Details</a>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : <p className="text-slate-400 italic font-medium bg-slate-50 p-8 rounded-2xl text-center border border-dashed border-slate-200">No staff achievements recorded.</p>}
                                            </div>

                                            {/* Student Achievements */}
                                            <div>
                                                <h3 className="text-2xl font-black text-[#234E70] mb-6 flex items-center gap-3 uppercase tracking-tight">
                                                    <span className="bg-gradient-to-br from-amber-50 to-orange-50 p-3 rounded-2xl text-[#FFAE50] shadow-sm border border-amber-100">
                                                        <Award size={24} />
                                                    </span>
                                                    Student Achievements
                                                </h3>
                                                {contentData?.student?.length > 0 ? (
                                                    <div className="grid grid-cols-1 gap-4">
                                                        {contentData.student.map((item, idx) => (
                                                            <div key={idx} className="bg-white border border-slate-100 p-6 shadow-sm rounded-2xl flex justify-between items-center group/item hover:shadow-xl hover:border-[#FFAE50]/30 transition-all duration-500 relative overflow-hidden">
                                                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#FFAE50] opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                                                                <p className="text-slate-700 font-bold text-lg leading-snug">{item.title}</p>
                                                                {item.read_more_value && (
                                                                    <a href={item.read_more_value} target="_blank" className="text-[#234E70] bg-[#FFAE50] hover:bg-[#FFAE50]/80 whitespace-nowrap px-6 py-2 rounded-xl shadow-lg font-black text-xs uppercase tracking-widest transition-all">Details</a>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : <p className="text-slate-400 italic font-medium bg-slate-50 p-8 rounded-2xl text-center border border-dashed border-slate-200">No student achievements recorded.</p>}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}