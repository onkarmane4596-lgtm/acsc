"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    GraduationCap,
    Users,
    Award,
    ArrowRight,
    BookOpen,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

export default function DepartmentShowcase() {
    const [departments, setDepartments] = useState([]);
    const [selectedDept, setSelectedDept] = useState(null);
    const [deptData, setDeptData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [scrollPosition, setScrollPosition] = useState(0);

    // Fetch all departments
    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const res = await fetch('/api/departments/list');
                const data = await res.json();
                setDepartments(data.departments || []);
                if (data.departments && data.departments.length > 0) {
                    setSelectedDept(data.departments[0].dept_id);
                }
            } catch (error) {
                console.error('Error fetching departments:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDepartments();
    }, []);

    // Fetch selected department data
    useEffect(() => {
        if (!selectedDept) return;

        const fetchDeptData = async () => {
            try {
                const res = await fetch(`/api/department/view?dept_id=${selectedDept}`);
                const data = await res.json();
                setDeptData(data);
            } catch (error) {
                console.error('Error fetching department data:', error);
            }
        };
        fetchDeptData();
    }, [selectedDept]);

    const scrollDepartments = (direction) => {
        const container = document.getElementById('dept-scroll-container');
        if (container) {
            const scrollAmount = 300;
            const newPosition = direction === 'left'
                ? scrollPosition - scrollAmount
                : scrollPosition + scrollAmount;
            container.scrollTo({ left: newPosition, behavior: 'smooth' });
            setScrollPosition(newPosition);
        }
    };

    if (loading) {
        return (
            <div className="py-12 text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
        );
    }

    return (
        <div className="py-12 px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-3 mb-4">
                    <div className="h-1 w-12 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-full"></div>
                    <GraduationCap className="w-10 h-10 text-[#0097B2]" />
                    <div className="h-1 w-12 bg-gradient-to-l from-[#234E70] to-[#0097B2] rounded-full"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] mb-4">
                    Our Departments
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Explore our diverse academic departments and discover excellence in education
                </p>
            </div>

            {/* Department Navigation */}
            <div className="relative mb-8">
                {/* Scroll Buttons */}
                <button
                    onClick={() => scrollDepartments('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition-colors"
                    aria-label="Scroll left"
                >
                    <ChevronLeft className="w-6 h-6 text-[#234E70]" />
                </button>
                <button
                    onClick={() => scrollDepartments('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition-colors"
                    aria-label="Scroll right"
                >
                    <ChevronRight className="w-6 h-6 text-[#234E70]" />
                </button>

                {/* Department Tabs */}
                <div
                    id="dept-scroll-container"
                    className="flex gap-3 overflow-x-auto scrollbar-hide px-12 py-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {departments.map((dept) => (
                        <button
                            key={dept.dept_id}
                            onClick={() => setSelectedDept(dept.dept_id)}
                            className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 whitespace-nowrap ${selectedDept === dept.dept_id
                                ? 'bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white shadow-lg shadow-blue-500/50 scale-105'
                                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                                }`}
                        >
                            {dept.depart_name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Department Content */}
            {deptData && deptData.info && (
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 lg:p-12">
                        {/* Left Side - Info */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#234E70] to-[#0097B2] mb-4">
                                    {deptData.info.dept_name || deptData.info.depart_name}
                                </h3>
                                {deptData.about.text.length > 0 && (
                                    <div
                                        className="text-gray-600 line-clamp-4 prose prose-sm"
                                        dangerouslySetInnerHTML={{ __html: deptData.about.text[0]?.content }}
                                    />
                                )}
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 text-center">
                                    <Users className="w-8 h-8 text-[#0097B2] mx-auto mb-2" />
                                    <div className="text-3xl font-black text-[#234E70]">
                                        {deptData.faculty?.length || 0}
                                    </div>
                                    <div className="text-sm text-gray-600 font-semibold">Faculty Members</div>
                                </div>
                                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 text-center">
                                    <Award className="w-8 h-8 text-[#FFAE50] mx-auto mb-2" />
                                    <div className="text-3xl font-black text-[#234E70]">
                                        {(deptData.achievements?.staff?.length || 0) + (deptData.achievements?.student?.length || 0)}
                                    </div>
                                    <div className="text-sm text-gray-600 font-semibold">Achievements</div>
                                </div>
                            </div>

                            {/* Recent Achievements */}
                            {(deptData.achievements?.staff?.length > 0 || deptData.achievements?.student?.length > 0) && (
                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6">
                                    <h4 className="font-bold text-[#234E70] mb-3 flex items-center gap-2">
                                        <Award className="w-5 h-5 text-green-600" />
                                        Recent Achievements
                                    </h4>
                                    <div className="space-y-2">
                                        {[...(deptData.achievements.staff || []), ...(deptData.achievements.student || [])]
                                            .slice(0, 3)
                                            .map((achievement, idx) => (
                                                <div key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                                    <span className="text-green-600 mt-1">•</span>
                                                    <span className="line-clamp-1">{achievement.title}</span>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            )}

                            {/* View Full Department Button */}
                            <Link
                                href={`/department/view?id=${selectedDept}`}
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                <BookOpen className="w-5 h-5" />
                                Explore Department
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>

                        {/* Right Side - Gallery */}
                        <div className="space-y-4">
                            {deptData.about.images.length > 0 ? (
                                <div className="grid grid-cols-2 gap-4">
                                    {deptData.about.images.slice(0, 4).map((img, idx) => (
                                        <div
                                            key={img.id}
                                            className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 ${idx === 0 ? 'col-span-2 h-64' : 'h-48'
                                                }`}
                                        >
                                            <img
                                                src={img.image_path}
                                                alt="Department"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            ) : deptData.gallery?.length > 0 ? (
                                <div className="grid grid-cols-2 gap-4">
                                    {deptData.gallery.slice(0, 4).map((img, idx) => (
                                        <div
                                            key={img.id}
                                            className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 ${idx === 0 ? 'col-span-2 h-64' : 'h-48'
                                                }`}
                                        >
                                            <img
                                                src={img.image_path}
                                                alt={img.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-full flex items-center justify-center">
                                    <div className="text-center text-gray-400">
                                        <GraduationCap className="w-20 h-20 mx-auto mb-4 opacity-50" />
                                        <p className="text-lg font-semibold">No images available</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
