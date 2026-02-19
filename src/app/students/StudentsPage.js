"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import {
    GraduationCap,
    BookOpen,
    Award,
    Users
} from "lucide-react";

export default function StudentsPage() {
    const resources = [
        {
            title: "Scholarships",
            icon: Award,
            color: "blue",
            description: "Information about government and institutional scholarships.",
            link: "/EXAMINATION/institutional-scholarship"
        },
        {
            title: "Examinations",
            icon: BookOpen,
            color: "emerald",
            description: "Exam schedules, results, and guidelines.",
            link: "/EXAMINATION/university-examination"
        },
        {
            title: "Student Council",
            icon: Users,
            color: "orange",
            description: "Representative body for student welfare and activities.",
            link: "#"
        },
        {
            title: "Alumni",
            icon: GraduationCap,
            color: "purple",
            description: "Connect with past students and network.",
            link: "#"
        }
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
                            Student's Corner
                        </h1>
                        <p className="text-cyan-100 font-medium text-lg max-w-2xl mx-auto">
                            Resources, Support & Activities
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

                {/* MAIN CONTENT */}
                <div className="max-w-7xl mx-auto px-4 mt-12">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {resources.map((item, index) => (
                            <Link href={item.link} key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all group block">
                                <div className={`w-12 h-12 rounded-xl bg-${item.color}-50 text-${item.color}-600 flex items-center justify-center mb-4 group-hover:bg-${item.color}-600 group-hover:text-white transition-colors`}>
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-[#234E70] mb-2">{item.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-12 bg-blue-50 rounded-3xl p-8 border border-blue-100 text-center">
                        <h3 className="text-2xl font-bold text-[#234E70] mb-4">Need Help?</h3>
                        <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                            Contact the administrative office or your department head for assistance with admissions,
                            documents, or academic queries.
                        </p>
                        <Link href="/contact" className="inline-block bg-[#234E70] text-white px-8 py-3 rounded-full font-bold hover:bg-[#0097B2] transition-colors shadow-lg">
                            Contact Office
                        </Link>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
