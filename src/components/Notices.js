"use client";

import { useState, useEffect, useRef } from 'react';
import DetailModal from './DetailModal';
import NewBadge from './NewBadge';

export default function Notices({ notices = [] }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const isHoveredRef = useRef(false);

  const [noticesData, setNoticesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch data
  useEffect(() => {
    async function fetchNotices() {
      try {
        const res = await fetch("/api/notices", { next: { revalidate: 60 } });
        if (!res.ok) {
          const errorText = await res.text();
          console.error(`Failed to fetch notices: ${res.status} ${res.statusText} - ${errorText}`);
          return;
        }
        const result = await res.json();

        if (result.success && Array.isArray(result.data)) {
          const mapped = result.data.map(item => ({
            id: item?.id,
            title: item?.title || "Untitled Notice",
            date: item?.notice_date || "N/A",
            type: item?.category || "General",
            priority: item?.priority || 'medium',
            pdfUrl: item?.pdf_path || null,
            category: item?.category || "General"
          }));
          setNoticesData(mapped);
        } else if (Array.isArray(result)) {
          setNoticesData(result);
        }
      } catch (error) {
        console.error("Error fetching notices:", error);
      } finally {
        setLoading(false);
      }
    }

    if (notices && notices.length > 0) {
      setNoticesData(notices);
      setLoading(false);
    } else {
      fetchNotices();
    }
  }, [notices]);

  // Default notices (fallback if needed)
  const defaultNotices = [
    {
      id: 1,
      title: "Examination Schedule 2024-25 Released",
      date: new Date().toISOString().split('T')[0],
      type: "Academic",
      priority: "high",
      category: "Academic",
      description: "The examination schedule for the academic year 2024-25 has been released."
    }
  ];

  const displayNotices = noticesData.length > 0 ? noticesData : (loading ? [] : defaultNotices);

  const isNew = (dateString) => {
    if (!dateString) return false;
    const noticeDate = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - noticeDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 10;
  };

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '0px' }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Hover ref update
  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  // Auto-scroll logic
  useEffect(() => {
    if (displayNotices.length <= 3) return;
    if (isHoveredRef.current) return;

    const scrollSpeed = 0.8;
    const itemHeight = 75;
    let animationId;

    const animate = () => {
      if (isHoveredRef.current) return;

      setScrollPosition((prev) => {
        const totalHeight = itemHeight * displayNotices.length;
        if (prev >= totalHeight) return 0;
        return prev + scrollSpeed;
      });

      animationId = requestAnimationFrame(animate);
    };

    setScrollPosition(0);
    const startDelay = setTimeout(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;

        if ((isInViewport || isVisible) && !isHoveredRef.current) {
          animationId = requestAnimationFrame(animate);
        }
      }
    }, 300);

    return () => {
      clearTimeout(startDelay);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [displayNotices.length, isVisible, isHovered]);

  const duplicatedNotices = displayNotices.length > 3 ? [...displayNotices, ...displayNotices] : displayNotices;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Academic': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'General': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Sports': return 'bg-green-100 text-green-800 border-green-200';
      case 'Scholarship': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Cultural': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleItemClick = (notice) => {
    let pdfUrl = notice.pdfUrl || notice.pdf || notice.pdf_path || notice.fileUrl || notice.file_url || notice.documentUrl || notice.document_url;
    if (!pdfUrl && notice.id) {
      pdfUrl = `/api/notices/${notice.id}/pdf`;
    }
    if (pdfUrl) {
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      console.warn('No PDF URL available for notice:', notice.id);
      setSelectedItem(notice);
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <div
        ref={containerRef}
        className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col transition-all duration-500"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white px-4 py-3 flex-shrink-0">
          <div className="flex items-center space-x-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <h3 className="text-sm font-bold tracking-wide">NOTICES</h3>
          </div>
        </div>

        {/* Scrolling Container */}
        <div className="flex-1 overflow-hidden relative">
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translateY(-${scrollPosition}px)`,
              transition: 'none'
            }}
          >
            {displayNotices.length === 0 && !loading ? (
              <div className="flex items-center justify-center p-4 text-gray-500 text-sm h-full">
                No notices available.
              </div>
            ) : (
              duplicatedNotices.map((notice, index) => {
                return (
                  <div
                    key={`${notice.id}-${index}`}
                    onClick={() => handleItemClick(notice)}
                    className="px-3 py-2.5 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-all duration-200 relative group"
                    style={{ height: '75px', minHeight: '75px' }}
                  >
                    <div className="flex items-center gap-2.5 h-full">
                      {/* Priority Indicator */}
                      <div className={`w-2 h-2 ${getPriorityColor(notice.priority)} rounded-full flex-shrink-0`}></div>

                      {/* Calendar Icon */}
                      <div className="flex-shrink-0">
                        <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                        {/* Type Badge */}
                        <div className="flex items-center gap-2">
                          <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${getTypeColor(notice.type)}`}>
                            {notice.type}
                          </div>
                        </div>

                        {/* Title */}
                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                          {isNew(notice.date) && <NewBadge />}
                          <h4 className="text-xs font-semibold text-gray-900 line-clamp-1 leading-tight group-hover:text-[#0097B2] transition-colors duration-200 truncate">
                            {notice.title}
                          </h4>
                          <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" title="Click to view PDF">
                            <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                          </svg>
                        </div>

                        {/* Date */}
                        {/* <p className="text-[10px] text-[#FF6B6B] font-medium">
                          {formatDate(notice.date)}
                        </p> */}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      <DetailModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        item={selectedItem}
        type="notice"
      />
    </>
  );
}
