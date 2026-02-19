"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Home,
    Info,
    Users,
    BookOpen,
    Award,
    Lightbulb,
    Image as ImageIcon,
    Briefcase,
    Calendar,
    GraduationCap,
    Handshake,
    Sparkles,
    Menu,
    X,
    ChevronRight
} from "lucide-react";

export default function DepartmentSidebar({ activeSection, onSectionChange, departmentName }) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const menuItems = [
        { id: "about", label: "About", icon: Info },
        { id: "faculty", label: "Faculty", icon: Users },
        {
            id: "academic", label: "Academics", icon: BookOpen,
            children: [
                { id: "academic-calendar", label: "Academic Calendar" },
                { id: "diploma-courses", label: "Diploma Courses" },
                { id: "skill-courses", label: "Skill Courses" },
                { id: "syllabus", label: "Syllabus & Workload" }
            ]
        },
        {
            id: "research", label: "Research", icon: Lightbulb,
            children: [
                { id: "publications", label: "Publications" },
                { id: "research-advisory", label: "Research Advisory" },
                { id: "phd-candidates", label: "PhD Candidates" }
            ]
        },
        { id: "achievements", label: "Achievements", icon: Award },
        {
            id: "activities", label: "Activities", icon: Sparkles,
            children: [
                { id: "extension-activities", label: "Extension Activities" },
                { id: "student-centric", label: "Student Centric" },
                { id: "workshops", label: "Workshops & Conferences" }
            ]
        },
        { id: "placement", label: "Placements", icon: Briefcase },
        {
            id: "partnerships", label: "Partnerships", icon: Handshake,
            children: [
                { id: "mou-linkages", label: "MOU & Linkages" },
                { id: "industrial-advisory", label: "Industrial Advisory" }
            ]
        },
        { id: "gallery", label: "Gallery", icon: ImageIcon }
    ];

    const handleItemClick = (id) => {
        onSectionChange(id);
        setIsMobileOpen(false);
    };

    const MenuItem = ({ item, isChild = false }) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id ||
            (item.children && item.children.some(child => child.id === activeSection));
        const [isExpanded, setIsExpanded] = useState(isActive);

        return (
            <div>
                <button
                    onClick={() => {
                        if (item.children) {
                            setIsExpanded(!isExpanded);
                        } else {
                            handleItemClick(item.id);
                        }
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${isChild ? "text-sm pl-12" : ""
                        } ${activeSection === item.id
                            ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                >
                    <div className="flex items-center gap-3">
                        {Icon && <Icon className="w-5 h-5" />}
                        <span className="font-medium">{item.label}</span>
                    </div>
                    {item.children && (
                        <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                    )}
                </button>

                {item.children && isExpanded && (
                    <div className="mt-1 space-y-1">
                        {item.children.map((child) => (
                            <button
                                key={child.id}
                                onClick={() => handleItemClick(child.id)}
                                className={`w-full flex items-center px-4 py-2 pl-12 rounded-lg text-sm transition-all ${activeSection === child.id
                                        ? "bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                {child.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all"
            >
                {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Sidebar */}
            <div
                className={`fixed lg:sticky top-0 left-0 h-screen lg:h-auto bg-white border-r border-gray-200 shadow-xl lg:shadow-none transition-transform duration-300 z-40 overflow-y-auto ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    } w-80`}
            >
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-6 border-b border-white/10">
                    <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white mb-3 text-sm">
                        <Home className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <h2 className="text-xl font-bold">{departmentName || "Department"}</h2>
                    <p className="text-sm text-white/70 mt-1">Navigation</p>
                </div>

                {/* Menu Items */}
                <div className="p-4 space-y-2">
                    {menuItems.map((item) => (
                        <MenuItem key={item.id} item={item} />
                    ))}
                </div>
            </div>

            {/* Mobile Overlay */}
            {isMobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 z-30"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}
        </>
    );
}
