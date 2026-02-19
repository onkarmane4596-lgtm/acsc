"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();

  // Function to determine active tab based on current path
  const getActiveTabFromPath = (path) => {
    if (path === "/") return "HOME";
    if (path.startsWith("/ABOUT-US/")) return "ABOUT US";
    if (path.startsWith("/ADMINISTRATION/")) return "ADMINISTRATION";
    if (
      path.startsWith("/arts/") ||
      path.startsWith("/commerce") ||
      path.startsWith("/science/")
    )
      return "DEPARTMENTAL PROFILE";
    if (path.startsWith("/EXAMINATION/")) return "EXAMINATION";
    if (path.startsWith("/RESEARCH/")) return "RESEARCH";
    if (path.startsWith("/IQAC/") || path.startsWith("/NAAC-Documents"))
      return "IQAC/NAAC";
    if (path.startsWith("/FEEDBACK/")) return "FEEDBACK";
    if (path.startsWith("/POLICIES/")) return "POLICIES";
    return "HOME";
  };

  // Initialize activeTab with the correct value from the start
  const [activeTab, setActiveTab] = useState(() =>
    getActiveTabFromPath(pathname)
  );
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false);
  const [isAdministrationOpen, setIsAdministrationOpen] = useState(false);
  const [isDepartmentalOpen, setIsDepartmentalOpen] = useState(false);
  const [openDepartmentSubmenu, setOpenDepartmentSubmenu] = useState(null); // 'arts', 'commerce', 'science', or null
  const [isExaminationOpen, setIsExaminationOpen] = useState(false);
  const [isResearchOpen, setIsResearchOpen] = useState(false);
  const [isIqacOpen, setIsIqacOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isPoliciesOpen, setIsPoliciesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

  // Update active tab when pathname changes
  useEffect(() => {
    const newActiveTab = getActiveTabFromPath(pathname);
    setActiveTab(newActiveTab);
  }, [pathname]);

  return (
    <header className="bg-gradient-to-r from-[#234E70] to-[#0097B2] shadow-xl border-b-4 border-[#FFAE50] sticky top-0 z-50 overflow-visible">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 py-1 sm:py-1 md:py-1 lg:py-1 xl:py-1 2xl:py-1">
        {/* Desktop Navigation - Enhanced Breakpoints */}
        <nav className="hidden xl:flex xl:justify-center xl:items-center xl:space-x-1 xl:px-4 2xl:space-x-2 2xl:px-6">
          {/* Home - Active Tab */}
          <div
            className={`flex items-center justify-center py-1 px-3 xl:px-4 2xl:px-6 transition-all duration-300 group relative cursor-pointer rounded-lg ${
              activeTab === "HOME" ? "bg-[#FFAE50] shadow-lg" : ""
            }`}
          >
            <Link
              href="/"
              onClick={() => setActiveTab("HOME")}
              className="text-white font-semibold text-sm xl:text-base 2xl:text-lg transition-all duration-300 whitespace-nowrap flex items-center space-x-1"
            >
              <span>HOME</span>
            </Link>
          </div>

          {/* About Us with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "ABOUT US" || isAboutUsOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsAboutUsOpen(true)}
            onMouseLeave={() => setIsAboutUsOpen(false)}
          >
            <Link
              href="/ABOUT-US/College-at-a-Glance"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("ABOUT US")}
            >
              <span>ABOUT US</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isAboutUsOpen && (
              <div className="absolute top-full left-0 mt-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <Link
                    href="/ABOUT-US/about-founder"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    About Founder
                  </Link>
                  <Link
                    href="/ABOUT-US/about-sanstha"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    About Sanstha
                  </Link>
                  <Link
                    href="/ABOUT-US/about-management"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    About Management
                  </Link>
                  <Link
                    href="/ABOUT-US/College-at-a-Glance"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    College at a Glance
                  </Link>
                  <Link
                    href="/ABOUT-US/vision-mission"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Vision &amp; Mission
                  </Link>
                  <Link
                    href="/ABOUT-US/past-principals"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Past Principals
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Administration with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "ADMINISTRATION" || isAdministrationOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsAdministrationOpen(true)}
            onMouseLeave={() => setIsAdministrationOpen(false)}
          >
            <Link
              href="/ADMINISTRATION/college-committees"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("ADMINISTRATION")}
            >
              <span>ADMINISTRATION</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isAdministrationOpen && (
              <div className="absolute top-full left-0 mt-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <Link
                    href="/ADMINISTRATION/cdc"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    CDC
                  </Link>
                  <Link
                    href="/ADMINISTRATION/college-committees"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    College Committees
                  </Link>
                  <Link
                    href="/ADMINISTRATION/statutory-committees"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Statutory Committees
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Departmental Profile with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "DEPARTMENTAL PROFILE" || isDepartmentalOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsDepartmentalOpen(true)}
            onMouseLeave={() => setIsDepartmentalOpen(false)}
          >
            <Link
              href="/arts/arts-marathi"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("DEPARTMENTAL PROFILE")}
            >
              <span>DEPARTMENTS</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu with Nested Submenus */}
            {isDepartmentalOpen && (
              <div
                className="absolute top-full left-0 mt-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50"
                onMouseLeave={() => setOpenDepartmentSubmenu(null)}
              >
                <div className="py-2">
                  {/* ARTS Department with Submenu */}
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenDepartmentSubmenu("arts")}
                    onMouseLeave={() => setOpenDepartmentSubmenu(null)}
                  >
                    <div className="px-4 py-2 text-sm font-semibold text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200 flex items-center justify-between cursor-pointer">
                      <span>ARTS</span>
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    {/* ARTS Submenu */}
                    {openDepartmentSubmenu === "arts" && (
                      <div className="absolute left-full top-0 ml-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-r-lg rounded-l-none shadow-xl border border-gray-200 border-l-0 z-50">
                        <div className="py-2">
                          <Link
                            href="/arts/arts-marathi"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Marathi
                          </Link>
                          <Link
                            href="/arts/arts-hindi"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Hindi
                          </Link>
                          <Link
                            href="/arts/arts-english"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            English
                          </Link>
                          <Link
                            href="/arts/arts-history"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            History
                          </Link>
                          <Link
                            href="/arts/arts-sociology"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Sociology
                          </Link>
                          <Link
                            href="/arts/arts-economics"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Economics
                          </Link>
                          <Link
                            href="/arts/arts-political-science"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Political Science
                          </Link>
                          <Link
                            href="/arts/arts-geography"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Geography
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* COMMERCE Department with Submenu */}
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenDepartmentSubmenu("commerce")}
                    onMouseLeave={() => setOpenDepartmentSubmenu(null)}
                  >
                    <div className="px-4 py-2 text-sm font-semibold text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200 flex items-center justify-between cursor-pointer">
                      <span>COMMERCE</span>
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    {/* COMMERCE Submenu */}
                    {openDepartmentSubmenu === "commerce" && (
                      <div className="absolute left-full top-0 ml-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-r-lg rounded-l-none shadow-xl border border-gray-200 border-l-0 z-50">
                        <div className="py-2">
                          <Link
                            href="/commerce"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Commerce
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* SCIENCE Department with Submenu */}
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenDepartmentSubmenu("science")}
                    onMouseLeave={() => setOpenDepartmentSubmenu(null)}
                  >
                    <div className="px-4 py-2 text-sm font-semibold text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200 flex items-center justify-between cursor-pointer">
                      <span>SCIENCE</span>
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    {/* SCIENCE Submenu */}
                    {openDepartmentSubmenu === "science" && (
                      <div className="absolute left-full top-0 ml-0 w-56 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-r-lg rounded-l-none shadow-xl border border-gray-200 border-l-0 z-50">
                        <div className="py-2">
                          <Link
                            href="/science/science-physics"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Physics
                          </Link>
                          <Link
                            href="/science/science-chemistry"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Chemistry
                          </Link>
                          <Link
                            href="/science/science-botony"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Botany
                          </Link>
                          <Link
                            href="/science/science-zoology"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Zoology
                          </Link>
                          <Link
                            href="/science/science-computer-science"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Computer Science
                          </Link>
                          <Link
                            href="/science/science-micro-biology"
                            className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                          >
                            Micro Biology
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Examination with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "EXAMINATION" || isExaminationOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsExaminationOpen(true)}
            onMouseLeave={() => setIsExaminationOpen(false)}
          >
            <Link
              href="/EXAMINATION/cie-calendar"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("EXAMINATION")}
            >
              <span>EXAMINATION</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isExaminationOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <Link
                    href="/EXAMINATION/cie-calendar"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    CIE Calendar
                  </Link>
                  <Link
                    href="/EXAMINATION/college-internal-examination"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    College Internal Examination
                  </Link>
                  <Link
                    href="/EXAMINATION/university-examination"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    University Examination
                  </Link>
                  <Link
                    href="/EXAMINATION/results"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Results
                  </Link>
                  <Link
                    href="/EXAMINATION/meritorious-students"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Meritorious Students
                  </Link>
                  {/* <Link
                    href="/EXAMINATION/convocation-ceremony"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Convocation Ceremony
                  </Link> */}
                  <Link
                    href="/EXAMINATION/institutional-scholarship"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Institutional Scholarship
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Research with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "RESEARCH" || isResearchOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsResearchOpen(true)}
            onMouseLeave={() => setIsResearchOpen(false)}
          >
            <Link
              href="/RESEARCH/Research-Guides"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("RESEARCH")}
            >
              <span>RESEARCH</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isResearchOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <Link
                    href="/RESEARCH/Research-Guides"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Research Guides
                  </Link>
                  <Link
                    href="/RESEARCH/Research-Projects"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Research Projects
                  </Link>
                  <Link
                    href="/RESEARCH/Seminar-Conference-Workshop"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Seminar/Conference/Workshop
                  </Link>
                  <Link
                    href="/RESEARCH/Avishkar"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Avishkar
                  </Link>
                  <Link
                    href="/RESEARCH/Plagiarism"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Plagiarism
                  </Link>
                  <Link
                    href="/RESEARCH/IPR-Activity"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    IPR Activity
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* IQAC/NAAC with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "IQAC/NAAC" || isIqacOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsIqacOpen(true)}
            onMouseLeave={() => setIsIqacOpen(false)}
          >
            <Link
              href="/IQAC/NAAC/IQAC-Committee"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("IQAC/NAAC")}
            >
              <span>IQAC/NAAC</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isIqacOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50 max-h-80 overflow-y-auto">
                <div className="py-2">
                  <Link
                    href="/IQAC/NAAC/IQAC-Committee"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    IQAC Committee
                  </Link>
                  <Link
                    href="/IQAC/NAAC/Core-Values"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Core Values
                  </Link>
                  <Link
                    href="/IQAC/NAAC/Perspective-Plan"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Perspective Plan
                  </Link>
                  <Link
                    href="/IQAC/NAAC/Meeting-Minutes"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Meeting Minutes
                  </Link>
                  <Link
                    href="/Naac-Accreditation/"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    NAAC Certificate
                  </Link>
                  
                  <Link
                    href="/IQAC/NAAC/AQARs"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    AQARs
                  </Link>
                  <Link
                    href="/IQAC/NAAC/IIQA"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    IIQA
                  </Link>
                  <Link
                    href="/IQAC/NAAC/SSR"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    SSR
                  </Link>
                  <Link
                    href="/IQAC/NAAC/IIQA-Undertaking"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    IIQA Undertaking
                  </Link>
                  <Link
                    href="/IQAC/NAAC/SSR-Links"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    SSR Links
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Feedback with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "FEEDBACK" || isFeedbackOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsFeedbackOpen(true)}
            onMouseLeave={() => setIsFeedbackOpen(false)}
          >
            <Link
              href="/FEEDBACK/Feedback-Links"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("FEEDBACK")}
            >
              <span>FEEDBACK</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isFeedbackOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <Link
                    href="/FEEDBACK/Feedback-Links"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Feedback Links
                  </Link>
                  <Link
                    href="/FEEDBACK/Feedback-Analysis"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Feedback Analysis
                  </Link>
                  <Link
                    href="/FEEDBACK/Action-Taken-Report"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Action Taken Report
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Policies with Dropdown */}
          <div
            className={`relative flex items-center justify-center py-1 px-3 sm:px-4 transition-all duration-300 group cursor-pointer rounded-lg ${
              activeTab === "POLICIES" || isPoliciesOpen
                ? "bg-[#FFAE50] shadow-lg"
                : ""
            }`}
            onMouseEnter={() => setIsPoliciesOpen(true)}
            onMouseLeave={() => setIsPoliciesOpen(false)}
          >
            <Link
              href="/POLICIES/PolicyOfCollege"
              className="text-white font-semibold text-sm transition-colors duration-300  whitespace-nowrap flex items-center space-x-1"
              onClick={() => setActiveTab("POLICIES")}
            >
              <span>POLICIES</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Clean Dropdown Menu */}
            {isPoliciesOpen && (
              <div className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="py-2">
                  <Link
                    href="/POLICIES/PolicyOfCollege"
                    className="block px-4 py-2 text-sm text-white hover:bg-[#FFAE50] hover:text-white transition-colors duration-200"
                  >
                    Policies of the College
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="xl:hidden flex justify-between items-center px-3 py-2">
          <div className="text-white font-bold text-sm">MENU</div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-[#FFAE50] transition-colors duration-200"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown with Submenus */}
        {isMobileMenuOpen && (
          <div className="xl:hidden bg-gradient-to-r from-[#234E70] to-[#0097B2] border-t border-[#FFAE50] transform transition-all duration-300 ease-in-out">
            <div className="px-4 py-2 space-y-1">
              {/* HOME */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <Link
                  href="/"
                  className={`block py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    activeTab === "HOME"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() => {
                    setActiveTab("HOME");
                    setIsMobileMenuOpen(false);
                  }}
                >
                  HOME
                </Link>
              </div>

              {/* ABOUT US with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "ABOUT_US" ||
                    activeTab === "ABOUT US"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "ABOUT_US"
                        ? null
                        : "ABOUT_US"
                    )
                  }
                >
                  <span>ABOUT US</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "ABOUT_US" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "ABOUT_US" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/ABOUT-US/about-founder"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About Founder
                    </Link>
                    <Link
                      href="/ABOUT-US/about-sanstha"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About Sanstha
                    </Link>
                    <Link
                      href="/ABOUT-US/about-management"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About Management
                    </Link>
                    <Link
                      href="/ABOUT-US/College-at-a-Glance"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      College at a Glance
                    </Link>
                    <Link
                      href="/ABOUT-US/vision-mission"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Vision &amp; Mission
                    </Link>
                    <Link
                      href="/ABOUT-US/past-principals"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Past Principals
                    </Link>
                  </div>
                )}
              </div>

              {/* ADMINISTRATION with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "ADMINISTRATION" ||
                    activeTab === "ADMINISTRATION"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "ADMINISTRATION"
                        ? null
                        : "ADMINISTRATION"
                    )
                  }
                >
                  <span>ADMINISTRATION</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "ADMINISTRATION"
                        ? "rotate-180"
                        : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "ADMINISTRATION" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/ADMINISTRATION/cdc"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      CDC
                    </Link>
                    <Link
                      href="/ADMINISTRATION/college-committees"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      College Committees
                    </Link>
                    <Link
                      href="/ADMINISTRATION/statutory-committees"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Statutory Committees
                    </Link>
                  </div>
                )}
              </div>

              {/* DEPARTMENTAL PROFILE with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "DEPARTMENTAL" ||
                    activeTab === "DEPARTMENTAL PROFILE"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "DEPARTMENTAL"
                        ? null
                        : "DEPARTMENTAL"
                    )
                  }
                >
                  <span>DEPARTMENTAL PROFILE</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "DEPARTMENTAL"
                        ? "rotate-180"
                        : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "DEPARTMENTAL" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    {/* ARTS Department */}
                    <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white text-xs font-bold mb-2 px-3 py-2 rounded-md shadow-md">
                      <span className="flex items-center">
                        <svg
                          className="w-3 h-3 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        ARTS
                      </span>
                    </div>
                    <Link
                      href="/arts/arts-marathi"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Marathi
                    </Link>
                    <Link
                      href="/arts/arts-hindi"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Hindi
                    </Link>
                    <Link
                      href="/arts/arts-english"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      English
                    </Link>
                    <Link
                      href="/arts/arts-history"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      History
                    </Link>
                    <Link
                      href="/arts/arts-sociology"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sociology
                    </Link>
                    <Link
                      href="/arts/arts-economics"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Economics
                    </Link>
                    <Link
                      href="/arts/arts-political-science"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Political Science
                    </Link>
                    <Link
                      href="/arts/arts-geography"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Geography
                    </Link>

                    {/* COMMERCE Department */}
                    <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white text-xs font-bold mb-2 px-3 py-2 rounded-md shadow-md mt-3">
                      <span className="flex items-center">
                        <svg
                          className="w-3 h-3 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                        </svg>
                        COMMERCE
                      </span>
                    </div>
                    <Link
                      href="/commerce"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Commerce
                    </Link>

                    {/* SCIENCE Department */}
                    <div className="bg-gradient-to-r from-[#FFAE50] to-[#B6862C] text-white text-xs font-bold mb-2 px-3 py-2 rounded-md shadow-md mt-3">
                      <span className="flex items-center">
                        <svg
                          className="w-3 h-3 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        SCIENCE
                      </span>
                    </div>
                    <Link
                      href="/science/science-physics"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Physics
                    </Link>
                    <Link
                      href="/science/science-chemistry"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Chemistry
                    </Link>
                    <Link
                      href="/science/science-botony"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Botany
                    </Link>
                    <Link
                      href="/science/science-zoology"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Zoology
                    </Link>
                    <Link
                      href="/science/science-computer-science"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Computer Science
                    </Link>
                    <Link
                      href="/science/science-micro-biology"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Micro Biology
                    </Link>
                  </div>
                )}
              </div>

              {/* EXAMINATION with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "EXAMINATION" ||
                    activeTab === "EXAMINATION"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "EXAMINATION"
                        ? null
                        : "EXAMINATION"
                    )
                  }
                >
                  <span>EXAMINATION</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "EXAMINATION"
                        ? "rotate-180"
                        : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "EXAMINATION" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/EXAMINATION/cie-calendar"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      CIE Calendar
                    </Link>
                    <Link
                      href="/EXAMINATION/college-internal-examination"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      College Internal Examination
                    </Link>
                    <Link
                      href="/EXAMINATION/university-examination"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      University Examination
                    </Link>
                    <Link
                      href="/EXAMINATION/results"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Results
                    </Link>
                    <Link
                      href="/EXAMINATION/meritorious-students"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Meritorious Students
                    </Link>
                    {/* <Link
                      href="/EXAMINATION/convocation-ceremony"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Convocation Ceremony
                    </Link> */}
                    <Link
                      href="/EXAMINATION/institutional-scholarship"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Institutional Scholarship
                    </Link>
                  </div>
                )}
              </div>

              {/* RESEARCH with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "RESEARCH" ||
                    activeTab === "RESEARCH"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "RESEARCH" ? null : "RESEARCH"
                    )
                  }
                >
                  <span>RESEARCH</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "RESEARCH" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "RESEARCH" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/RESEARCH/Research-Guides"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Research Guides
                    </Link>
                    <Link
                      href="/RESEARCH/Research-Projects"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Research Projects
                    </Link>
                    <Link
                      href="/RESEARCH/Seminar-Conference-Workshop"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Seminar/Conference/Workshop
                    </Link>
                    <Link
                      href="/RESEARCH/Avishkar"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Avishkar
                    </Link>
                    <Link
                      href="/RESEARCH/IPR-Activity"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      IPR Activity
                    </Link>
                    <Link
                      href="/RESEARCH/Plagiarism"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Plagiarism
                    </Link>
                  </div>
                )}
              </div>

              {/* IQAC/NAAC with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "IQAC" || activeTab === "IQAC/NAAC"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "IQAC" ? null : "IQAC"
                    )
                  }
                >
                  <span>IQAC/NAAC</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "IQAC" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "IQAC" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/IQAC/NAAC/IQAC-Committee"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      IQAC Committee
                    </Link>
                    <Link
                      href="/IQAC/NAAC/Core-Values"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Core Values
                    </Link>
                    <Link
                      href="/IQAC/NAAC/Perspective-Plan"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Perspective Plan
                    </Link>
                    <Link
                      href="/IQAC/NAAC/Meeting-Minutes"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Meeting Minutes
                    </Link>
                    <Link
                      href="/Naac-Accreditation/"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      NAAC Certificate
                    </Link>
                    <Link
                      href="/IQAC/NAAC/2nd%20Cycle"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      2nd Cycle
                    </Link>
                    <Link
                      href="/IQAC/NAAC/AQARs"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      AQARs
                    </Link>
                    <Link
                      href="/IQAC/NAAC/IIQA"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      IIQA
                    </Link>
                    <Link
                      href="/IQAC/NAAC/SSR"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      SSR
                    </Link>
                    <Link
                      href="/IQAC/NAAC/IIQA-Undertaking"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      IIQA Undertaking
                    </Link>
                    <Link
                      href="/IQAC/NAAC/SSR-Links"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      SSR Links
                    </Link>
                  </div>
                )}
              </div>

              {/* FEEDBACK with Dropdown */}
              <div className="border-b border-[#FFAE50]/20 pb-1">
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "FEEDBACK" ||
                    activeTab === "FEEDBACK"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "FEEDBACK" ? null : "FEEDBACK"
                    )
                  }
                >
                  <span>FEEDBACK</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "FEEDBACK" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "FEEDBACK" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/FEEDBACK/Feedback-Links"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Feedback Links
                    </Link>
                    <Link
                      href="/FEEDBACK/Feedback-Analysis"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Feedback Analysis
                    </Link>
                    <Link
                      href="/FEEDBACK/Action%20Taken%20Report"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Action Taken Report
                    </Link>
                  </div>
                )}
              </div>

              {/* POLICIES with Dropdown */}
              <div>
                <button
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm font-semibold transition-colors duration-200 rounded-lg ${
                    mobileDropdownOpen === "POLICIES" ||
                    activeTab === "POLICIES"
                      ? "bg-[#FFAE50] text-white shadow-lg"
                      : "text-white"
                  }`}
                  onClick={() =>
                    setMobileDropdownOpen(
                      mobileDropdownOpen === "POLICIES" ? null : "POLICIES"
                    )
                  }
                >
                  <span>POLICIES</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileDropdownOpen === "POLICIES" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {mobileDropdownOpen === "POLICIES" && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/10 rounded-lg p-2">
                    <Link
                      href="/POLICIES/PolicyOfCollege"
                      className="block text-white/90 hover:text-[#FFAE50] py-2 px-3 text-xs font-medium transition-colors duration-200 rounded hover:bg-[#FFAE50]/20"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Policies of the College
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile/Tablet Navigation - (hidden placeholder) */}
        <nav className="xl:hidden hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1 p-2">
            <Link
              href="#"
              className="bg-[#FFAE50] hover:from-[#B6862C] hover:to-[#FFAE50] py-2 sm:py-3 md:py-3 lg:py-4 px-1 text-center shadow-md hover:shadow-lg transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs sm:text-sm md:text-sm lg:text-base  transition-all duration-300 whitespace-nowrap">
                  HOME
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  ABOUT
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  ADMIN
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  DEPT
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  EXAM
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  RESEARCH
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  IQAC
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  FEEDBACK
                </span>
              </div>
            </Link>

            <Link
              href="#"
              className="bg-gradient-to-r from-[#234E70] to-[#0097B2] hover:from-[#FFAE50] hover:to-[#B6862C] py-3 px-1 text-center transition-all duration-300 group rounded"
            >
              <div className="flex flex-col items-center justify-center space-y-0.5">
                <span className="text-white font-semibold text-xs  transition-colors duration-300 whitespace-nowrap">
                  POLICIES
                </span>
              </div>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
