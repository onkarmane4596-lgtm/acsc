"use client";

import { useState } from "react";
import Link from "next/link";
import { FiBookOpen, FiUsers, FiAward, FiFileText, FiActivity, FiImage } from "react-icons/fi";

export default function DepartmentClientView({
    department,
    faculty = [],
    syllabus = [],
    achievements = [],
    activities = [],
    gallery = []
}) {
    const [activeTab, setActiveTab] = useState("about");

    const TABS = [
        { id: "about", label: "About", icon: <FiBookOpen /> },
        { id: "faculty", label: "Faculty", icon: <FiUsers /> },
        { id: "syllabus", label: "Syllabus", icon: <FiFileText /> },
        { id: "achievements", label: "Achievements", icon: <FiAward /> },
        { id: "activities", label: "Activities", icon: <FiActivity /> }, // Workshops
        { id: "gallery", label: "Gallery", icon: <FiImage /> },
    ];

    return (
        <>
            {/* Banner */}
            <section className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white py-12 shadow-lg text-center w-full">
                <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">
                    Department of {department.name}
                </h1>
                <p className="text-white/80 mt-2 text-lg">Excellence in Education</p>
            </section>

            {/* Breadcrumb */}
            <div className="bg-gray-100 py-3 text-sm text-gray-600 text-center shadow-sm w-full">
                <Link href="/" className="hover:text-[#0097B2]">Home</Link>{" "}
                / <span className="mx-1">Departments</span> /{" "}
                <span className="text-[#234E70] font-semibold">{department.name}</span>
            </div>

            {/* Main Content */}
            <section className="max-w-6xl mx-auto px-4 py-10 w-full min-h-[600px]">

                {/* Mobile Tab Dropdown or Scrollable List could go here, for now using flex wrap */}
                <div className="flex flex-wrap gap-2 justify-center mb-8 border-b pb-4">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-medium border
                    ${activeTab === tab.id
                                    ? "bg-[#234E70] text-white border-[#234E70] shadow-md transform scale-105"
                                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-[#0097B2] hover:text-[#0097B2]"}`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 min-h-[400px]">

                    {/* ABOUT */}
                    {activeTab === "about" && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                                <FiBookOpen className="text-[#0097B2]" /> About Department
                            </h2>
                            <div className="prose max-w-none text-gray-700 leading-relaxed">
                                {department.about ? (
                                    <p>{department.about}</p>
                                ) : (
                                    <p className="italic text-gray-500">Information about the {department.name} department will be updated soon.</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* FACULTY */}
                    {activeTab === "faculty" && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                                <FiUsers className="text-[#0097B2]" /> Faculty Members
                            </h2>
                            {faculty.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {faculty.map((member) => (
                                        <div key={member.id} className="bg-gray-50 rounded-xl p-6 border flex flex-col items-center text-center hover:shadow-md transition">
                                            <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 overflow-hidden">
                                                {/* Replace with actual image tag if photo exists */}
                                                {member.photo ? (
                                                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <FiUsers className="w-full h-full p-6 text-gray-400" />
                                                )}
                                            </div>
                                            <h3 className="font-bold text-lg text-gray-800">{member.name}</h3>
                                            <p className="text-[#0097B2] font-medium">{member.designation}</p>
                                            <p className="text-sm text-gray-500 mt-1">{member.qualification}</p>
                                            {member.resume && (
                                                <a href={member.resume} target="_blank" rel="noopener noreferrer" className="mt-4 text-xs bg-[#234E70] text-white px-3 py-1 rounded hover:bg-[#0097B2] transition">
                                                    View Profile
                                                </a>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 italic">No faculty members found.</p>
                            )}
                        </div>
                    )}

                    {/* SYLLABUS */}
                    {activeTab === "syllabus" && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                                <FiFileText className="text-[#0097B2]" /> Syllabus & Study Material
                            </h2>
                            {syllabus.length > 0 ? (
                                <div className="grid gap-4">
                                    {syllabus.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border hover:border-[#0097B2] transition">
                                            <div className="flex items-center gap-3">
                                                <FiFileText className="text-xl text-gray-400" />
                                                <span className="font-medium text-gray-700">{item.title || "Untitled Document"}</span>
                                            </div>
                                            <a href={item.file_path || "#"} target="_blank" rel="noopener noreferrer" className="text-[#0097B2] text-sm hover:underline">
                                                Download / View
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 italic">No syllabus documents available.</p>
                            )}
                        </div>
                    )}

                    {/* ACHIEVEMENTS */}
                    {activeTab === "achievements" && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                                <FiAward className="text-[#0097B2]" /> Achievements
                            </h2>
                            {achievements.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {achievements.map((ach) => (
                                        <div key={ach.id} className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition group">
                                            {ach.photo && (
                                                <div className="h-48 overflow-hidden">
                                                    <img src={ach.photo} alt={ach.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                                                </div>
                                            )}
                                            <div className="p-6">
                                                <h3 className="font-bold text-lg text-gray-800 mb-2">{ach.title}</h3>
                                                <p className="text-sm text-gray-500">{new Date(ach.achievement_date).toLocaleDateString()}</p>
                                                {ach.description && <p className="text-gray-600 mt-2 text-sm line-clamp-3">{ach.description}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 italic">No achievements listed yet.</p>
                            )}
                        </div>
                    )}

                    {/* ACTIVITIES / WORKSHOPS */}
                    {activeTab === "activities" && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                                <FiActivity className="text-[#0097B2]" /> Department Activities
                            </h2>
                            {activities.length > 0 ? (
                                <div className="space-y-6">
                                    {activities.map((act) => (
                                        <div key={act.id} className="bg-gray-50 p-6 rounded-xl border flex flex-col md:flex-row gap-6 hover:shadow-md transition">
                                            {/* Date Box */}
                                            <div className="md:w-32 flex-shrink-0 bg-white rounded-lg border flex flex-col items-center justify-center p-4 text-center">
                                                <span className="text-2xl font-bold text-[#234E70]">
                                                    {new Date(act.date || act.created_at).getDate()}
                                                </span>
                                                <span className="text-sm text-gray-500 uppercase">
                                                    {new Date(act.date || act.created_at).toLocaleString('default', { month: 'short' })}
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    {new Date(act.date || act.created_at).getFullYear()}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-xl text-gray-800">{act.title}</h3>
                                                <p className="text-gray-600 mt-2">{act.description}</p>
                                                {act.photos && (
                                                    <div className="mt-4 flex gap-2">
                                                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Has Photos</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 italic">No activities recorded.</p>
                            )}
                        </div>
                    )}

                    {/* GALLERY */}
                    {activeTab === "gallery" && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-[#234E70] mb-6 flex items-center gap-2">
                                <FiImage className="text-[#0097B2]" /> Photo Gallery
                            </h2>
                            {gallery.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {gallery.map((img) => (
                                        <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer bg-gray-100">
                                            <img src={img.image_path} alt={img.caption || "Gallery Image"} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                            <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2 opacity-0 group-hover:opacity-100 transition">
                                                <p className="text-white text-xs truncate text-center">{img.caption}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 italic">Gallery is empty.</p>
                            )}
                        </div>
                    )}

                </div>
            </section>
        </>
    );
}
