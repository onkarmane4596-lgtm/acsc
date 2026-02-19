"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import ScrollAnimation from "@/components/ScrollAnimation";
import Topbar from "@/components/Topbar";
import Link from "next/link";
import { useEffect, useState } from "react";

// Default downloads data
const defaultDownloads = [
  {
    id: 1,
    title: "Academic Calendar 2024-25",
    category: "Academic",
    size: "N/A",
    type: "PDF",
    date: "2024-01-15",
    downloads: 0,
    url: "/downloads/academic-calendar-2024-25.pdf",
  }
];

export default function DownloadsPage() {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDownload, setSelectedDownload] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchDownloads = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/downloads');
        if (!response.ok) {
          const errorText = await response.text();
          console.error(`Failed to fetch downloads: ${response.status} ${response.statusText} - ${errorText}`);
          setDownloads(defaultDownloads);
          return;
        }
        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const mapped = result.data.map(item => ({
            id: item?.id,
            title: item?.name || "Untitled",
            category: item?.category || 'General',
            size: item?.size || 'N/A',
            type: item?.file_url?.toLowerCase().endsWith('.pdf') ? 'PDF' : 'DOC',
            date: item?.created_at || "N/A",
            downloads: item?.downloads || 0,
            url: item?.file_url
          }));
          setDownloads(mapped);
        } else {
          setDownloads(defaultDownloads);
        }
      } catch (error) {
        console.error("Error fetching downloads:", error);
        setDownloads(defaultDownloads);
      } finally {
        setLoading(false);
      }
    };

    fetchDownloads();
  }, []);

  const getFileIcon = (type) => {
    switch (type?.toLowerCase()) {
      case "pdf":
        return (
          <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "doc":
      case "docx":
        return (
          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
              clipRule="evenodd"
            />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

  const handleDocumentClick = (download) => {
    setSelectedDownload(download);
    setShowOptions(true);
  };

  const handleView = () => {
    if (selectedDownload?.url) {
      window.open(selectedDownload.url, "_blank");
    }
    setShowOptions(false);
    setSelectedDownload(null);
  };

  const handleDownload = () => {
    if (selectedDownload?.url) {
      const link = document.createElement("a");
      link.href = selectedDownload.url;
      link.download = selectedDownload.title;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    setShowOptions(false);
    setSelectedDownload(null);
  };

  const handleCloseOptions = () => {
    setShowOptions(false);
    setSelectedDownload(null);
  };

  const categories = ["all", ...new Set(downloads.map((d) => d.category))];
  const filteredDownloads =
    filter === "all" ? downloads : downloads.filter((d) => d.category === filter);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar />
      <Header />
      <Navbar />

      {/* Page Header */}
      <div className="relative text-white py-6 sm:py-8 shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-[#234E70] to-[#0097B2] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">DOWNLOADS</h1>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3 px-6 text-sm text-gray-600 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="hover:text-[#0097B2] transition-colors cursor-pointer font-medium"
          >
            Home
          </Link>{" "}
          <span className="text-gray-400">/</span>{" "}
          <span className="text-[#234E70] font-semibold">Downloads</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-gradient-to-br from-[#E6F3FF] via-[#F0F7FF] to-[#E6F3FF] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#0097B2]/5 to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-[#FFAE50]/5 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-6 sm:py-8 md:py-10">
          {/* Filter Buttons */}
          {categories.length > 1 && (
            <div className="mb-6 flex flex-wrap gap-2 sm:gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm sm:text-base transition-all duration-200 ${filter === category
                    ? "bg-gradient-to-r from-[#0097B2] to-[#234E70] text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                    }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0097B2]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredDownloads.map((download, index) => (
                <ScrollAnimation
                  key={download.id}
                  direction="fadeUp"
                  delay={index * 100}
                  duration={600}
                >
                  <div
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 sm:p-6 hover:shadow-xl hover:border-[#0097B2] transition-all duration-300 transform hover:scale-105 cursor-pointer"
                    onClick={() => handleDocumentClick(download)}
                  >
                    <div className="flex items-start space-x-4">
                      {/* File Icon */}
                      <div className="flex-shrink-0">{getFileIcon(download.type)}</div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                          {download.title}
                        </h3>

                        <div className="space-y-2 mb-3">
                          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              {new Date(download.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs sm:text-sm text-gray-600">
                            {download.size !== 'N/A' && (
                              <span className="flex items-center space-x-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                                </svg>
                                <span>{download.size}</span>
                              </span>
                            )}
                            <span className="px-2 py-1 bg-gradient-to-r from-[#0097B2]/10 to-[#234E70]/10 text-[#0097B2] rounded text-xs font-medium">
                              {download.category}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                          <span className="text-xs text-gray-500">
                            {download.downloads} downloads
                          </span>
                          <svg
                            className="w-5 h-5 text-[#0097B2]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          )}

          {!loading && filteredDownloads.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📄</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No downloads available
              </h3>
              <p className="text-gray-500">Downloads will be displayed here when available.</p>
            </div>
          )}
        </div>
      </main>

      {/* View/Download Options Modal */}
      {showOptions && selectedDownload && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={handleCloseOptions}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {selectedDownload.title}
              </h3>
              <button
                onClick={handleCloseOptions}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  {new Date(selectedDownload.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              {selectedDownload.size !== 'N/A' && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                  <span>{selectedDownload.size}</span>
                </div>
              )}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
                <span>{selectedDownload.type}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span className="px-2 py-1 bg-gradient-to-r from-[#0097B2]/10 to-[#234E70]/10 text-[#0097B2] rounded text-xs font-medium">
                  {selectedDownload.category}
                </span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleView}
                className="flex-1 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span>View</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 bg-gradient-to-r from-[#FFAE50] to-[#B6862C] hover:from-[#FF9A2E] hover:to-[#A67020] text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
