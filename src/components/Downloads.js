"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Downloads({ downloads = [] }) {
  const [selectedDownload, setSelectedDownload] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [downloadsData, setDownloadsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Default downloads if none provided from backend
  const defaultDownloads = [
    {
      id: 1,
      title: "Academic Calendar 2024-25",
      category: "Academic",
      size: "2.5 MB",
      type: "PDF",
      date: "2024-01-15",
      downloads: 1250,
      url: "/downloads/academic-calendar-2024-25.pdf"
    }
  ];

  useEffect(() => {
    let isMounted = true;
    async function fetchDownloads() {
      if (!isMounted) return;
      try {
        console.log("Fetching downloads from: /api/downloads");
        const res = await fetch("/api/downloads", { cache: 'no-store' });
        if (!res.ok) {
          const errorText = await res.text();
          console.error(`Failed to fetch downloads: ${res.status} ${res.statusText} - ${errorText}`);
          return;
        }
        const result = await res.json();
        if (isMounted && result.success && Array.isArray(result.data)) {
          const mapped = result.data.map(item => ({
            id: item?.id,
            title: item?.name || "Untitled",
            category: item?.category || 'General',
            size: item?.size || 'N/A',
            type: item?.file_url?.toLowerCase().endsWith('.pdf') ? 'PDF' : 'DOC',
            date: item?.created_at ? new Date(item.created_at).toLocaleDateString('en-CA') : "N/A",
            downloads: item?.downloads || 0,
            url: item?.file_url
          }));
          setDownloadsData(mapped);
        }
      } catch (error) {
        console.error("Error fetching downloads:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (downloads && downloads.length > 0) {
      setDownloadsData(downloads);
      setLoading(false);
    } else if (downloadsData.length === 0 && loading) {
      fetchDownloads();
    }

    return () => { isMounted = false; };
  }, [downloads, downloadsData.length, loading]);

  const displayDownloads = downloadsData.length > 0 ? downloadsData : (loading ? [] : defaultDownloads);

  // Only duplicate downloads for marquee loop if there are enough items to scroll
  const duplicatedDownloads = displayDownloads.length > 3 ? [...displayDownloads, ...displayDownloads] : displayDownloads;

  const getFileIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf':
        return (
          <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        );
      case 'doc':
      case 'docx':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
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
      window.open(selectedDownload.url, '_blank');
    }
    setShowOptions(false);
    setSelectedDownload(null);
  };

  const handleDownload = () => {
    if (selectedDownload?.url) {
      const link = document.createElement('a');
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

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col min-h-[300px] sm:min-h-[350px] md:min-h-[400px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-2 sm:p-2.5 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xs sm:text-sm font-medium">DOWNLOADS</h3>
        </div>
      </div>

      {/* Downloads List - Vertical Marquee */}
      <div
        className="flex-1 overflow-hidden relative min-h-[200px] sm:min-h-[250px] md:min-h-[300px]"
        onMouseEnter={(e) => {
          const marquee = e.currentTarget.querySelector('.animate-vertical-marquee');
          if (marquee) marquee.style.animationPlayState = 'paused';
        }}
        onMouseLeave={(e) => {
          const marquee = e.currentTarget.querySelector('.animate-vertical-marquee');
          if (marquee) marquee.style.animationPlayState = 'running';
        }}
      >
        <div className="absolute inset-0 p-2">
          <div className={`${displayDownloads.length > 3 ? 'animate-vertical-marquee' : ''} space-y-1.5`}>
            {duplicatedDownloads.map((download, index) => (
              <div
                key={`${download.id}-${index}`}
                className="p-2 rounded-lg border border-gray-200 hover:border-[#0097B2] hover:shadow-md transition-all duration-200 bg-white cursor-pointer"
                onClick={() => handleDocumentClick(download)}
              >
                <div className="flex items-start space-x-2 sm:space-x-3">
                  {/* File Icon */}
                  <div className="flex-shrink-0 mt-0.5 sm:mt-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
                      {getFileIcon(download.type)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 py-0.5">
                    <h4 className="text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-1.5 line-clamp-2 leading-tight">
                      {download.title}
                    </h4>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-gray-600">
                      <span className="flex items-center space-x-1">
                        <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className="truncate">{download.date}</span>
                      </span>
                      {download.size !== 'N/A' && <span className="truncate">{download.size}</span>}
                    </div>
                  </div>

                  {/* Click Indicator */}
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {displayDownloads.length === 0 && !loading && (
            <div className="text-center py-8">
              <svg className="w-12 h-12 mx-auto text-gray-300 mb-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              <h3 className="text-sm font-medium text-gray-700 mb-1">No downloads available</h3>
              <p className="text-xs text-gray-500">Downloads will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* View All Button */}
      <div className="bg-gray-50 border-t border-gray-200 p-2 flex-shrink-0">
        <Link
          href="/downloads"
          className="w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          <span>View All</span>
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* View/Download Options Modal */}
      {showOptions && selectedDownload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleCloseOptions}>
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">{selectedDownload.title}</h3>
              <button
                onClick={handleCloseOptions}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span>{selectedDownload.date}</span>
              </div>
              {selectedDownload.size !== 'N/A' && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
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
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleView}
                className="flex-1 bg-gradient-to-r from-[#0097B2] to-[#234E70] hover:from-[#007A9B] hover:to-[#1a3d56] text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>View</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 bg-gradient-to-r from-[#FFAE50] to-[#B6862C] hover:from-[#FF9A2E] hover:to-[#A67020] text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
