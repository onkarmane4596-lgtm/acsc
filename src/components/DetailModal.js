"use client";

import { useEffect } from 'react';

export default function DetailModal({ isOpen, onClose, item, type = 'notice' }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTypeColor = (itemType) => {
    switch (itemType) {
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
      case 'Workshop':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Get PDF URL from various possible property names
  const pdfUrl = item.pdfUrl || item.pdf || item.pdf_url || item.fileUrl || item.file_url || item.documentUrl || item.document_url;

  const handleViewPDF = () => {
    if (pdfUrl) {
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      // Construct PDF URL based on ID
      const constructedUrl = type === 'notice' 
        ? `/api/notices/${item.id}/pdf`
        : `/api/announcements/${item.id}/pdf`;
      window.open(constructedUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-md transition-opacity duration-300 overflow-x-hidden"
      onClick={onClose}
      style={{ animation: isOpen ? 'fadeIn 0.3s ease-out' : 'none' }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[95vh] overflow-hidden overflow-x-hidden transform transition-all duration-300 scale-100 border border-gray-100"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: isOpen ? 'slideUp 0.3s ease-out' : 'none' }}
      >
        {/* Header - Enhanced */}
        <div className="bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] text-white p-4 sm:p-5 md:p-6 relative overflow-hidden">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full -ml-12 -mb-12"></div>
          </div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2.5 sm:p-3 shadow-lg border border-white/30">
                {type === 'notice' ? (
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                  </svg>
                ) : (
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
                  </svg>
                )}
              </div>
              <div>
                <h2 className="text-base sm:text-lg md:text-xl font-bold">
                  {type === 'notice' ? 'Notice Details' : 'Announcement Details'}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5">View complete information</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-[#FFAE50] transition-all duration-200 p-2 hover:bg-white/10 rounded-lg active:scale-95"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content - Enhanced */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto overflow-x-hidden max-h-[calc(95vh-180px)] custom-scrollbar">
          {/* Type Badge & Priority */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            {item.type && (
              <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border-2 ${getTypeColor(item.type)} shadow-sm`}>
                <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                </svg>
                {item.type}
              </span>
            )}
            {item.priority && (
              <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold ${
                item.priority === 'high' ? 'bg-red-100 text-red-800 border-2 border-red-200' :
                item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800 border-2 border-yellow-200' :
                'bg-green-100 text-green-800 border-2 border-green-200'
              } shadow-sm`}>
                <span className={`w-2 h-2 rounded-full mr-1.5 ${
                  item.priority === 'high' ? 'bg-red-500' :
                  item.priority === 'medium' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}></span>
                {item.priority.toUpperCase()} PRIORITY
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
            {item.title}
          </h3>

          {/* Date - Enhanced */}
          <div className="flex items-center space-x-2 text-sm sm:text-base text-gray-600 mb-6 pb-5 border-b-2 border-gray-200">
            <div className="bg-[#0097B2]/10 rounded-lg p-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <span className="font-medium text-gray-700">Published on:</span>
              <span className="ml-2 font-semibold text-[#0097B2]">{formatDate(item.date)}</span>
            </div>
          </div>

          {/* Description/Content - Enhanced */}
          {item.description && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Description</h4>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 sm:p-5 border border-gray-200">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {item.description}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer - Enhanced with PDF Button */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 sm:px-6 md:px-8 py-4 sm:py-5 border-t-2 border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Click outside or press ESC to close</span>
          </div>
          <div className="flex items-center gap-3">
            {/* PDF Button */}
            {(pdfUrl || item.id) && (
              <button
                onClick={handleViewPDF}
                className="bg-red-500 hover:bg-red-600 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg active:scale-95"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd"/>
                </svg>
                <span className="hidden sm:inline">View PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>
            )}
            {/* Close Button */}
            <button
              onClick={onClose}
              className="bg-[#0097B2] hover:bg-[#007A9B] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg active:scale-95"
            >
              <span>Close</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0097B2;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #007A9B;
        }
      `}} />
    </div>
  );
}

