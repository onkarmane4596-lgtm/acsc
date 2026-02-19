"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();

  /* ---------------- ACTIVE TAB ---------------- */
  const getActiveTabFromPath = (path) => {
    if (path === "/") return "HOME";
    if (path.startsWith("#")) return "ABOUT US";
    if (path.startsWith("#")) return "ADMINISTRATION";
    if (path.startsWith("#") || path.startsWith("/department") || path.startsWith("/commerce") || path.startsWith("/science"))
      return "DEPARTMENTS";
    if (path.startsWith("#")) return "EXAMINATION";
    if (path.startsWith("#")) return "RESEARCH";
    if (path.startsWith("#") || path.startsWith("/Naac")) return "IQAC / NAAC";
    if (path.startsWith("#")) return "FEEDBACK";
    if (path.startsWith("#")) return "POLICIES";
    return "";
  };

  const [activeTab, setActiveTab] = useState(() =>
    getActiveTabFromPath(pathname)
  );

  useEffect(() => {
    setActiveTab(getActiveTabFromPath(pathname));
  }, [pathname]);

  /* ---------------- STATE ---------------- */
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const [departments, setDepartments] = useState([]);

  /* ---------------- FETCH DEPARTMENTS ---------------- */
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await fetch('/api/departments/list');
        const data = await res.json();
        setDepartments(data.departments || []);
      } catch (error) {
        console.error('Error fetching departments:', error);
      }
    };
    fetchDepartments();
  }, []);
  /* ---------------- MENU ---------------- */
  const MENU = [
    { label: "HOME", href: "/" },
    {
      label: "ABOUT US",
      href: "#",
      children: [
        { label: "About Founder", href: "/ABOUT-US/about-founder" },
        { label: "About Sanstha", href: "/ABOUT-US/about-sanstha" },
        { label: "About Management", href: "/ABOUT-US/about-management" },
        { label: "College at a Glance", href: "/ABOUT-US/College-at-a-Glance" },
        { label: "Vision & Mission", href: "/ABOUT-US/vision-mission" },
        { label: "Past Principals", href: "/ABOUT-US/past-principals" },
      ],
    },
    {
      label: "ADMINISTRATION",
      href: "#",
      children: [
        { label: "CDC", href: "/ADMINISTRATION/cdc" },
        { label: "College Committees", href: "/ADMINISTRATION/college-committees" },
        { label: "Statutory Committees", href: "/ADMINISTRATION/statutory-committees" },
      ],
    },
    {
      label: "DEPARTMENTS",
      href: "#",
      dynamic: true, // Mark as dynamic to render departments from state
    },
    {
      label: "EXAMINATION",
      href: "#",
      children: [
        { label: "CIE Calendar", href: "/EXAMINATION/cie-calendar" },
        { label: "Internal Examination", href: "/EXAMINATION/college-internal-examination" },
        { label: "University Examination", href: "/EXAMINATION/university-examination" },
        { label: "Results", href: "/EXAMINATION/results" },
        { label: "Meritorious Students", href: "/EXAMINATION/meritorious-students" },
        { label: "Institutional Scholarship", href: "/EXAMINATION/institutional-scholarship" },
      ],
    },
    {
      label: "RESEARCH",
      href: "#",
      children: [
        { label: "Research Guides", href: "/RESEARCH/Research-Guides" },
        { label: "Research Projects", href: "/RESEARCH/Research-Projects" },
        { label: "Seminar / Conference / Workshop", href: "/RESEARCH/Seminar-Conference-Workshop" },
        { label: "Avishkar", href: "/RESEARCH/Avishkar" },
        { label: "Plagiarism", href: "/RESEARCH/Plagiarism" },
        { label: "IPR Activity", href: "/RESEARCH/IPR-Activity" },
      ],
    },
    {
      label: "IQAC / NAAC",
      href: "#",
      children: [
        { label: "IQAC Committee", href: "/IQAC/NAAC/IQAC-Committee" },
        { label: "Core Values", href: "/IQAC/NAAC/Core-Values" },
        { label: "Perspective Plan", href: "/IQAC/NAAC/Perspective-Plan" },
        { label: "Meeting Minutes", href: "/IQAC/NAAC/Meeting-Minutes" },
        { label: "NAAC Certificate", href: "/Naac-Accreditation/" },
        { label: "AQARs", href: "/IQAC/NAAC/AQARs" },
        { label: "AQAR Supporting Document", href: "/IQAC/NAAC/AQAR-Documents" },
        { label: "NAAC Supporting Document", href: "/IQAC/NAAC/NAAC-Documents" },
        { label: "IIQA", href: "/IQAC/NAAC/IIQA" },
        { label: "IIQA Undertaking", href: "/IQAC/NAAC/IIQA-Undertaking" },
        { label: "SSR", href: "/IQAC/NAAC/SSR" },
        // { label: "SSR Supportive Documents", href: "/IQAC/NAAC/SSR-Links" },
      ],
    },
    {
      label: "FEEDBACK",
      href: "#",
      children: [
        { label: "Feedback Links", href: "/FEEDBACK/Feedback-Links" },
        { label: "Feedback Analysis", href: "/FEEDBACK/Feedback-Analysis" },
        { label: "Action Taken Report", href: "/FEEDBACK/Action-Taken-Report" },
      ],
    },
    {
      label: "POLICIES",
      href: "/POLICIES/PolicyOfCollege",
    },
  ];

  // Helper to close mobile menu
  const closeMobile = () => setIsMobileMenuOpen(false);

  /* ---------------- REUSABLE MENU ITEM COMPONENT ---------------- */
  const NavItem = ({ item, isMobile }) => {
    const hasChildren = item.children || item.dynamic;
    const isActive = activeTab === item.label;

    // Desktop logic
    const isDesktopOpen = openDropdown === item.label;

    // Mobile logic
    const isMobileOpen = mobileDropdownOpen === item.label;
    const toggleMobile = () => setMobileDropdownOpen(isMobileOpen ? null : item.label);

    // Common click handler for Link
    const handleLinkClick = () => {
      if (isMobile) closeMobile();
    };

    // Desktop: Parent is 'li', Mobile: Parent is 'div'
    const Container = isMobile ? "div" : "li";
    const containerProps = isMobile
      ? { className: "border-b border-white/20" }
      : {
        className: "relative",
        onMouseEnter: () => setOpenDropdown(item.label),
        onMouseLeave: () => setOpenDropdown(null)
      };

    const linkClasses = isMobile
      ? `w-full flex justify-between py-2 text-[15px] text-white ${isActive ? "bg-[#FFAE50] rounded-md px-2" : ""}`
      : `px-4 py-2 rounded-lg font-medium text-[14px] text-white flex items-center gap-1 ${isActive ? "bg-[#FFAE50] shadow-lg" : ""}`;

    return (
      <Container {...containerProps}>
        {/* === LABEL / TRIGGER === */}
        {isMobile && hasChildren ? (
          <button className={linkClasses} onClick={toggleMobile}>
            {item.label} {"▾"}
          </button>
        ) : (
          <Link href={item.href} className={linkClasses} onClick={handleLinkClick}>
            {item.label}
            {!isMobile && hasChildren && (
              <svg className="w-3 h-3 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 10l5 5 5-5" />
              </svg>
            )}
          </Link>
        )}

        {/* === DROPDOWN CONTENT === */}
        {hasChildren && ((isMobile && isMobileOpen) || (!isMobile && isDesktopOpen)) && (
          <div className={
            isMobile
              ? "ml-4"
              : "absolute top-full left-0 w-64 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl"
          }>
            {/* Dynamic Departments - Grouped by Type */}
            {item.dynamic && (() => {
              // Group departments by type
              const grouped = departments.reduce((acc, dept) => {
                const type = dept.dept_type || 'Other';
                if (!acc[type]) acc[type] = [];
                acc[type].push(dept);
                return acc;
              }, {});

              return Object.keys(grouped).sort().map((type) => (
                <div key={type} className={!isMobile ? "relative group/sub" : ""}>
                  {/* Type Header */}
                  <button
                    className={
                      isMobile
                        ? "w-full flex justify-between py-1 text-[14px] text-white/90 font-semibold"
                        : "w-full px-4 py-2 text-[14px] text-white hover:bg-[#FFAE50] flex justify-between items-center text-left font-semibold"
                    }
                  >
                    {type}
                    <span className="text-xs">›</span>
                  </button>
                  {/* Departments under this type */}
                  <div
                    className={
                      isMobile
                        ? "pl-4 border-l border-white/10 ml-2"
                        : "absolute left-full top-0 hidden group-hover/sub:block w-48 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl"
                    }
                  >
                    {grouped[type].map((dept) => (
                      <Link
                        key={dept.dept_id}
                        href={`/department/view?id=${dept.dept_id}`}
                        className={
                          isMobile
                            ? "block py-1 text-[13px] text-white/80"
                            : "block px-4 py-2 text-[14px] text-white hover:bg-[#FFAE50]"
                        }
                        onClick={handleLinkClick}
                      >
                        {dept.depart_name}
                      </Link>
                    ))}
                  </div>
                </div>
              ));
            })()}

            {/* Static Children */}
            {item.children?.map((child) => (
              <div key={child.label} className={!isMobile ? "relative group/sub" : ""}>
                {child.children ? (
                  // Nested Dropdown (for Arts/Science)
                  <>
                    <button
                      className={
                        isMobile
                          ? "w-full flex justify-between py-1 text-[14px] text-white/90 font-semibold"
                          : "w-full px-4 py-2 text-[14px] text-white hover:bg-[#FFAE50] flex justify-between items-center text-left"
                      }
                    // onClick removed to prevent closing parent menu in mobile (static expansion)
                    >
                      {child.label}
                      <span className="text-xs">›</span>
                    </button>
                    {/* Nested Menu */}
                    <div
                      className={
                        isMobile
                          ? "pl-4 border-l border-white/10 ml-2"
                          : "absolute left-full top-0 hidden group-hover/sub:block w-48 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg shadow-xl"
                      }
                    >
                      {child.children.map((subChild) => (
                        <Link
                          key={subChild.label}
                          href={subChild.href}
                          className={
                            isMobile
                              ? "block py-1 text-[13px] text-white/80"
                              : "block px-4 py-2 text-[14px] text-white hover:bg-[#FFAE50]"
                          }
                          onClick={handleLinkClick}
                        >
                          {subChild.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  // Regular Link
                  <Link
                    href={child.href}
                    className={
                      isMobile
                        ? "block py-1 text-[14px] text-white/90"
                        : "block px-4 py-2 text-[14px] text-white hover:bg-[#FFAE50]"
                    }
                    onClick={handleLinkClick}
                  >
                    {child.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </Container>
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#234E70] to-[#0097B2] border-b-4 border-[#FFAE50] shadow-xl">
      {/* ================= DESKTOP ================= */}
      <nav className="hidden xl:flex justify-center py-2">
        <ul className="flex gap-1">
          {MENU.map((item) => (
            <NavItem key={item.label} item={item} isMobile={false} />
          ))}
        </ul>
      </nav>

      {/* ================= MOBILE ================= */}
      <div className="xl:hidden flex justify-between items-center px-4 py-3">
        <span className="text-white font-semibold text-[15px]">MENU</span>
        <button className="text-white text-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          ☰
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="xl:hidden bg-gradient-to-r from-[#234E70] to-[#0097B2] px-4 pb-4">
          {MENU.map((item) => (
            <NavItem key={item.label} item={item} isMobile={true} />
          ))}
        </div>
      )}
    </header>
  );
}
