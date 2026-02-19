"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Topbar from "@/components/Topbar";
import Footer from "@/components/Footer";

export default function WeAreInNewsPage() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [imageErrors, setImageErrors] = useState({});

    useEffect(() => {
        let isMounted = true;
        async function fetchNews() {
            try {
                const res = await fetch("/api/newspapers", { cache: 'no-store' });
                if (!res.ok) throw new Error("Failed to fetch news");
                const result = await res.json();
                if (isMounted && result.success) {
                    setNews(result.data);
                }
            } catch (error) {
                console.error("Error fetching news:", error);
            } finally {
                if (isMounted) setLoading(false);
            }
        }
        fetchNews();
        return () => { isMounted = false; };
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString('en-CA');
    };

    const handleImageError = (id) => {
        setImageErrors((prev) => ({ ...prev, [id]: true }));
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Topbar />
            <Header />
            <Navbar />

            <main className="flex-grow py-12 px-4 sm:px-3 lg:px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#234E70] uppercase tracking-wider mb-4">
                            We Are In News
                        </h1>
                        <div className="w-24 h-1 bg-[#FFAE50] mx-auto"></div>
                        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                            Stay updated with the latest media coverage and press highlights of our institution.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#234E70]"></div>
                        </div>
                    ) : news.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {news.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    <div className="relative aspect-[4/3] w-full border-b border-gray-100">
                                        {item.file_path && !imageErrors[item.id] ? (
                                            <Image
                                                src={item.file_path}
                                                alt={item.title}
                                                fill
                                                className="object-contain p-2"
                                                onError={() => handleImageError(item.id)}
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-gradient-to-br from-[#234E70] to-[#0097B2] flex items-center justify-center text-white">
                                                <span className="text-6xl">📰</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="px-3 py-1 bg-[#E6F3FF] text-[#234E70] text-xs font-bold rounded-full uppercase tracking-widest leading-none">
                                                {item.author || "Media"}
                                            </span>
                                            <span className="text-xs text-gray-500 font-medium">
                                                {formatDate(item.news_date)}
                                            </span>
                                        </div>
                                        <h2 className="text-lg font-bold text-gray-900 line-clamp-2 mb-4 leading-tight">
                                            {item.title}
                                        </h2>
                                        {item.file_path && (
                                            <a
                                                href={item.file_path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center text-[#0097B2] font-semibold text-sm hover:text-[#234E70] transition-colors"
                                            >
                                                Read Full Story
                                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                            <span className="text-6xl mb-4 block">📄</span>
                            <h3 className="text-xl font-bold text-gray-400">No news articles found</h3>
                            <p className="text-gray-500 mt-2">Check back later for recent updates.</p>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
