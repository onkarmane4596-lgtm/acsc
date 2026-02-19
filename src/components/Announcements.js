"use client";

import { useState, useEffect, useRef } from 'react';
import DetailModal from './DetailModal';
import NewBadge from './NewBadge';

export default function Announcements({ announcements = [] }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);



  const [announcementsData, setAnnouncementsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        const res = await fetch("/api/announcements", { next: { revalidate: 60 } });
        if (!res.ok) {
          console.error("Failed to fetch announcements");
          setLoading(false);
          return;
        }
        const result = await res.json();
        if (result.success && Array.isArray(result.data)) {
          setAnnouncementsData(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch announcements:", error);
      } finally {
        setLoading(false);
      }
    }

    if (announcements && announcements.length > 0) {
      setAnnouncementsData(announcements);
      setLoading(false);
    } else {
      fetchAnnouncements();
    }
  }, [announcements]);

  const displayAnnouncements = announcementsData.length > 0 ? announcementsData : [];

  const isNew = (dateString) => {
    if (!dateString) return false;
    const announceDate = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - announceDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 10;
  };

  // Intersection Observer to detect when component becomes visible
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

  // Update ref when hover state changes
  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  // Auto-scrolling animation with seamless loop - pauses on hover
  useEffect(() => {
    if (displayAnnouncements.length <= 3) return;

    // Don't scroll if user is hovering
    if (isHoveredRef.current) return;

    const scrollSpeed = 0.8;
    const itemHeight = 75;
    let animationId;

    const animate = () => {
      // Check if hovering - use ref to get latest value
      if (isHoveredRef.current) {
        return; // Stop animation when hovering
      }

      setScrollPosition((prev) => {
        const totalHeight = itemHeight * displayAnnouncements.length;

        if (prev >= totalHeight) {
          return 0;
        }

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
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [displayAnnouncements.length, isVisible, isHovered]);

  const duplicatedAnnouncements = displayAnnouncements.length > 3 ? [...displayAnnouncements, ...displayAnnouncements] : displayAnnouncements;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-blue-500';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Academic':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'General':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Sports':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Scholarship':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Cultural':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleItemClick = (announcement) => {
    // Check for PDF URL in various possible property names from backend
    let pdfUrl = announcement.pdfUrl || announcement.pdf || announcement.pdf_url || announcement.fileUrl || announcement.file_url || announcement.documentUrl || announcement.document_url;

    // If no PDF URL is provided, construct one based on announcement ID
    // This assumes backend will serve PDFs at this endpoint
    if (!pdfUrl && announcement.id) {
      // Construct PDF URL - adjust this path based on your backend API structure
      pdfUrl = `/api/announcements/${announcement.id}/pdf`;
      // Alternative: pdfUrl = `/uploads/announcements/${announcement.id}.pdf`;
    }

    // Always try to open PDF
    if (pdfUrl) {
      // Open PDF in a new tab
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      // If still no URL, show modal as fallback
      console.warn('No PDF URL available for announcement:', announcement.id);
      setSelectedItem(announcement);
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
        <div className="bg-gradient-to-r from-[#FFAE50] to-[#FF8E53] text-white px-4 py-3 flex-shrink-0">
          <div className="flex items-center space-x-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <h3 className="text-sm font-bold tracking-wide">ANNOUNCEMENTS</h3>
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
            {displayAnnouncements.length === 0 && !loading ? (
              <div className="flex items-center justify-center p-4 text-gray-500 text-sm">
                No announcements available.
              </div>
            ) : (
              duplicatedAnnouncements.map((announcement, index) => {
                return (
                  <div
                    key={`${announcement.id}-${index}`}
                    onClick={() => handleItemClick(announcement)}
                    className="px-3 py-2.5 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-all duration-200 relative group"
                    style={{ height: '75px', minHeight: '75px' }}
                  >
                    <div className="flex items-center gap-2.5 h-full">
                      {/* Priority Indicator */}
                      <div className={`w-2 h-2 ${getPriorityColor(announcement.priority)} rounded-full flex-shrink-0`}></div>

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
                          <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${getTypeColor(announcement.type)}`}>
                            {announcement.type}
                          </div>
                        </div>

                        {/* Title */}
                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                          {isNew(announcement.date) ? <NewBadge /> : null}
                          <h4 className="text-xs font-semibold text-gray-900 line-clamp-1 leading-tight group-hover:text-[#0097B2] transition-colors duration-200 truncate">
                            {announcement.title}
                          </h4>
                          <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" title="Click to view PDF">
                            <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>

                      {/* Date */}
                      {/* // <p className="text-[10px] text-[#FFAE50] font-medium">
                      //   {formatDate(announcement.date)}
                      // </p> */}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div >

      {/* Modal */}
      <DetailModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        item={selectedItem}
        type="announcement"
      />
    </>
  );
}
