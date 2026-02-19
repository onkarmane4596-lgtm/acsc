"use client";

export default function RightSidebar({ links = [] }) {
  // Default links if none provided from backend
  const defaultLinks = [
    {
      id: 1,
      title: "Shivaji University",
      url: "https://www.unishivaji.ac.in",
      icon: "university"
    },
    {
      id: 2,
      title: "Vivekanand Shikshan Sanstha",
      url: "https://www.vivekanandshikshansanstha.edu.in",
      icon: "institution"
    },
    {
      id: 3,
      title: "UGC Official",
      url: "https://www.ugc.ac.in",
      icon: "government"
    },
    {
      id: 4,
      title: "Maharashtra Government",
      url: "https://www.maharashtra.gov.in",
      icon: "government"
    },
    {
      id: 5,
      title: "National Scholarships",
      url: "https://www.scholarships.gov.in",
      icon: "scholarship"
    },
    {
      id: 6,
      title: "Maharashtra DBT",
      url: "https://www.mahadbtmahait.gov.in",
      icon: "scholarship"
    },
    {
      id: 7,
      title: "NPTEL Courses",
      url: "https://www.nptel.ac.in",
      icon: "education"
    },
    {
      id: 8,
      title: "SWAYAM",
      url: "https://www.swayam.gov.in",
      icon: "education"
    },
    {
      id: 9,
      title: "Digital Library",
      url: "https://www.ndl.gov.in",
      icon: "library"
    },
    {
      id: 10,
      title: "Naukri.com",
      url: "https://www.naukri.com",
      icon: "career"
    },
    {
      id: 11,
      title: "Indeed",
      url: "https://www.indeed.co.in",
      icon: "career"
    },
    {
      id: 12,
      title: "LinkedIn",
      url: "https://www.linkedin.com",
      icon: "career"
    }
  ];

  const displayLinks = links.length > 0 ? links : defaultLinks;

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'university':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17 1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
          </svg>
        );
      case 'institution':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H2a1 1 0 01-1-1V6a1 1 0 011-1h1V4z" clipRule="evenodd"/>
          </svg>
        );
      case 'government':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
          </svg>
        );
      case 'scholarship':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        );
      case 'education':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
          </svg>
        );
      case 'library':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
          </svg>
        );
      case 'career':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm3-1a1 1 0 011-1h2a1 1 0 011 1v1H9V5z" clipRule="evenodd"/>
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
          </svg>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-[280px] sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-2 sm:p-2.5 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
          </svg>
          <h3 className="text-xs sm:text-sm font-medium">IMPORTANT LINKS</h3>
        </div>
      </div>

      {/* Links List with Scrolling */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-2 sm:p-3">
          <div className="space-y-1.5 sm:space-y-2">
            {displayLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-2 sm:p-3 rounded-lg border border-gray-200 hover:border-[#0097B2] hover:shadow-md transition-all duration-200 group bg-white hover:bg-gray-50 touch-manipulation"
                aria-label={`Visit ${link.title}`}
              >
                <div className="flex items-start space-x-2 sm:space-x-3">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-[#0097B2] to-[#007A9B] text-white rounded-lg flex items-center justify-center group-hover:from-[#FFAE50] group-hover:to-[#B6862C] transition-all duration-200 shadow-sm">
                    {getIcon(link.icon)}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0 py-0.5">
                    <h4 className="text-[11px] sm:text-xs md:text-sm font-medium text-gray-900 group-hover:text-[#0097B2] transition-colors duration-200 line-clamp-2 leading-tight">
                      {link.title}
                    </h4>
                    
                    {/* External Link Icon */}
                    <div className="mt-1.5 sm:mt-2 flex justify-end">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-[#0097B2] transition-colors duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"/>
                        <path d="M5 5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
          
          {/* Empty State */}
          {displayLinks.length === 0 && (
            <div className="text-center py-8">
              <svg className="w-12 h-12 mx-auto text-gray-300 mb-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
              </svg>
              <h3 className="text-sm font-medium text-gray-700 mb-1">No links available</h3>
              <p className="text-xs text-gray-500">Links will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
