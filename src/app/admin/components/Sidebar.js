"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  FiAward,
  FiBookOpen,
  FiChevronDown,
  FiHome,
  FiInfo,
  FiLayers,
  FiLogOut,
  FiUsers,
  FiFileText,
  FiFolder,
  FiDownload,
  FiBriefcase,
  FiActivity,
  FiCalendar,
  FiMessageSquare,
  FiShield,
  FiLink,
} from "react-icons/fi";

export default function Sidebar() {
  const pathname = usePathname();
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openGroup, setOpenGroup] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  // Determine active group based on pathname
  useEffect(() => {
    if (pathname.startsWith("/admin/departments")) setOpenGroup("Departments");
    else if (pathname.startsWith("/admin/notices")) setOpenGroup("Notices");
    else if (pathname.startsWith("/admin/news")) setOpenGroup("News");
    else if (pathname.startsWith("/admin/event")) setOpenGroup("Events");
    else if (pathname.startsWith("/admin/announcements")) setOpenGroup("Announcements");
    else if (pathname.startsWith("/admin/gallery")) setOpenGroup("Gallery");
    else if (pathname.startsWith("/admin/home-slider")) setOpenGroup("Home Slider");
    else if (pathname.startsWith("/admin/popups")) setOpenGroup("Popups");
    else if (pathname.startsWith("/admin/newspapers")) setOpenGroup("Newspapers");
    else if (pathname.startsWith("/admin/testimonials")) setOpenGroup("Testimonials");
    else if (pathname.startsWith("/admin/faqs")) setOpenGroup("FAQs");
    else if (pathname.startsWith("/admin/academic-calendar")) setOpenGroup("Academic Calendar");
    else if (pathname.startsWith("/admin/gr-reports")) setOpenGroup("GR Reports");
    else if (pathname.startsWith("/admin/aaa-reports")) setOpenGroup("AAA Reports");
    else if (pathname.startsWith("/admin/iqac-minutes")) setOpenGroup("IQAC Minutes");
    else if (pathname.startsWith("/admin/audit-certification")) setOpenGroup("Audit & Certs");
    else if (pathname.startsWith("/admin/collaboration-linkages")) setOpenGroup("Collabs & Linkages");
    else if (pathname.startsWith("/admin/aqar-supporting-docs")) setOpenGroup("AQAR Supp. Docs");
    else if (pathname.startsWith("/admin/aqar-documents")) setOpenGroup("AQAR Documents");
    else if (pathname.startsWith("/admin/nirf")) setOpenGroup("NIRF");
    else if (pathname.startsWith("/admin/ariia-report")) setOpenGroup("ARIIA Report");
    else if (pathname.startsWith("/admin/naac-docs")) setOpenGroup("SSR Docs");
    else if (pathname.startsWith("/admin/naac-certificates")) setOpenGroup("NAAC Certs");
    else if (pathname.startsWith("/admin/dvv-documents")) setOpenGroup("DVV Documents");
    else if (pathname.startsWith("/admin/downloads")) setOpenGroup("Downloads");
    else if (pathname.startsWith("/admin/tenders")) setOpenGroup("Tenders");
    else if (pathname.startsWith("/admin/activities")) setOpenGroup("Activities");
    else if (pathname.startsWith("/admin/users")) setOpenGroup("User Management");
    else setOpenGroup("");
  }, [pathname]);

  const fetchUser = async () => {
    try {
      const res = await fetch("/api/admin/me");
      if (res.ok) {
        const data = await res.json();
        // user.permissions is a JSON string or array from DB
        let perms = data.user.permissions;
        if (typeof perms === "string") {
          try { perms = JSON.parse(perms); } catch (e) { perms = []; }
        }
        setPermissions(perms || []);
      }
    } catch (error) {
      console.error("Failed to fetch user permissions", error);
    } finally {
      setLoading(false);
    }
  };

  const hasPermission = (label) => {
    if (label === "Dashboard") return true;
    return permissions.includes(label);
  };

  const handleToggle = (label) => {
    setOpenGroup(openGroup === label ? "" : label);
  };

  if (loading) return <aside className="w-64 min-h-screen bg-[#234E70] text-white flex items-center justify-center text-sm">Loading...</aside>;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-64 bg-gradient-to-b from-[#234E70] to-[#0097B2] text-white flex flex-col shadow-2xl transition-transform duration-300">

      {/* HEADER */}
      <div className="p-4 text-xl font-bold border-b border-white/20">
        Admin Panel
      </div>

      {/* MENU */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">

        {/* --- OVERVIEW --- */}
        <div className="mb-2">
          <SidebarItem
            icon={<FiHome className="w-4 h-4" />}
            label="Dashboard"
            href="/admin"
            active={pathname === "/admin"}
          />
        </div>

        {/* --- CONTENT MANAGEMENT --- */}
        <SidebarCategory label="Content Management" />

        {hasPermission("File Manager") && (
          <SidebarItem
            icon={<FiFolder className="w-4 h-4" />}
            label="File Manager"
            href="/admin/file-manager"
            active={pathname === "/admin/file-manager"}
          />
        )}

        {hasPermission("Departments") && (
          <SidebarGroup
            icon={<FiLayers className="w-4 h-4" />}
            label="Departments"
            active={pathname.startsWith("/admin/departments")}
            isOpen={openGroup === "Departments"}
            onToggle={() => handleToggle("Departments")}
          >
            <SidebarSubItem label="Add Department" href="/admin/departments/add" active={pathname === "/admin/departments/add"} />
            <SidebarSubItem label="Manage Departments" href="/admin/departments/manage" active={pathname === "/admin/departments/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Notices") && (
          <SidebarGroup
            icon={<FiInfo className="w-4 h-4" />}
            label="Notices"
            active={pathname.startsWith("/admin/notices")}
            isOpen={openGroup === "Notices"}
            onToggle={() => handleToggle("Notices")}
          >
            <SidebarSubItem label="Add Notice" href="/admin/notices/add" active={pathname === "/admin/notices/add"} />
            <SidebarSubItem label="Manage Notices" href="/admin/notices/manage" active={pathname === "/admin/notices/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("News") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="News"
            active={pathname.startsWith("/admin/news")}
            isOpen={openGroup === "News"}
            onToggle={() => handleToggle("News")}
          >
            <SidebarSubItem label="Add News" href="/admin/news/add" active={pathname === "/admin/news/add"} />
            <SidebarSubItem label="Manage News" href="/admin/news/manage" active={pathname === "/admin/news/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Event") && (
          <SidebarGroup
            icon={<FiCalendar className="w-4 h-4" />}
            label="Events"
            active={pathname.startsWith("/admin/event")}
            isOpen={openGroup === "Events"}
            onToggle={() => handleToggle("Events")}
          >
            <SidebarSubItem label="Add Event" href="/admin/event/add" active={pathname === "/admin/event/add"} />
            <SidebarSubItem label="Manage Event" href="/admin/event/manage" active={pathname === "/admin/event/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Announcements") && (
          <SidebarGroup
            icon={<FiBriefcase className="w-4 h-4" />} // FiBriefcase used as generic icon or swap
            label="Announcements"
            active={pathname.startsWith("/admin/announcements")}
            isOpen={openGroup === "Announcements"}
            onToggle={() => handleToggle("Announcements")}
          >
            <SidebarSubItem label="Add Announcement" href="/admin/announcements/add" active={pathname === "/admin/announcements/add"} />
            <SidebarSubItem label="Manage Announcements" href="/admin/announcements/manage" active={pathname === "/admin/announcements/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Gallery") && (
          <SidebarGroup
            icon={<FiLayers className="w-4 h-4" />}
            label="Gallery"
            active={pathname.startsWith("/admin/gallery")}
            isOpen={openGroup === "Gallery"}
            onToggle={() => handleToggle("Gallery")}
          >
            <SidebarSubItem label="Add Photo" href="/admin/gallery/add" active={pathname === "/admin/gallery/add"} />
            <SidebarSubItem label="Manage Gallery" href="/admin/gallery/manage" active={pathname === "/admin/gallery/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Home Slider") && (
          <SidebarGroup
            icon={<FiLayers className="w-4 h-4" />}
            label="Home Slider"
            active={pathname.startsWith("/admin/home-slider")}
            isOpen={openGroup === "Home Slider"}
            onToggle={() => handleToggle("Home Slider")}
          >
            <SidebarSubItem label="Add Page Slider" href="/admin/home-slider/add" active={pathname === "/admin/home-slider/add"} />
            <SidebarSubItem label="Manage Page Slider" href="/admin/home-slider/manage" active={pathname === "/admin/home-slider/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Popups") && (
          <SidebarGroup
            icon={<FiMessageSquare className="w-4 h-4" />}
            label="Popups"
            active={pathname.startsWith("/admin/popups")}
            isOpen={openGroup === "Popups"}
            onToggle={() => handleToggle("Popups")}
          >
            <SidebarSubItem label="Add Popup" href="/admin/popups/add" active={pathname === "/admin/popups/add"} />
            <SidebarSubItem label="Manage Popups" href="/admin/popups/manage" active={pathname === "/admin/popups/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Newspapers") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="Newspapers"
            active={pathname.startsWith("/admin/newspapers")}
            isOpen={openGroup === "Newspapers"}
            onToggle={() => handleToggle("Newspapers")}
          >
            <SidebarSubItem label="Add Newspaper" href="/admin/newspapers/add" active={pathname === "/admin/newspapers/add"} />
            <SidebarSubItem label="Manage Newspapers" href="/admin/newspapers/manage" active={pathname === "/admin/newspapers/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Testimonials") && (
          <SidebarGroup
            icon={<FiMessageSquare className="w-4 h-4" />}
            label="Testimonials"
            active={pathname.startsWith("/admin/testimonials")}
            isOpen={openGroup === "Testimonials"}
            onToggle={() => handleToggle("Testimonials")}
          >
            <SidebarSubItem label="Add Testimonial" href="/admin/testimonials/add" active={pathname === "/admin/testimonials/add"} />
            <SidebarSubItem label="Manage Testimonials" href="/admin/testimonials/manage" active={pathname === "/admin/testimonials/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("FAQs") && (
          <SidebarGroup
            icon={<FiInfo className="w-4 h-4" />}
            label="FAQs"
            active={pathname.startsWith("/admin/faqs")}
            isOpen={openGroup === "FAQs"}
            onToggle={() => handleToggle("FAQs")}
          >
            <SidebarSubItem label="Add FAQ" href="/admin/faqs/add" active={pathname === "/admin/faqs/add"} />
            <SidebarSubItem label="Manage FAQs" href="/admin/faqs/manage" active={pathname === "/admin/faqs/manage"} />
          </SidebarGroup>
        )}


        {/* --- ACADEMICS --- */}
        <SidebarCategory label="Academics" />

        {hasPermission("Academic Calendar") && (
          <SidebarGroup
            icon={<FiCalendar className="w-4 h-4" />}
            label="Academic Calendar"
            active={pathname.startsWith("/admin/academic-calendar")}
            isOpen={openGroup === "Academic Calendar"}
            onToggle={() => handleToggle("Academic Calendar")}
          >
            <SidebarSubItem label="Add Calendar" href="/admin/academic-calendar/add" active={pathname === "/admin/academic-calendar/add"} />
            <SidebarSubItem label="Manage Calendar" href="/admin/academic-calendar/manage" active={pathname === "/admin/academic-calendar/manage"} />
          </SidebarGroup>
        )}


        {/* --- REPORTS & NAAC --- */}
        <SidebarCategory label="Reports & NAAC" />

        {hasPermission("GR Reports") && (
          <SidebarGroup
            icon={<FiBookOpen className="w-4 h-4" />}
            label="GR Reports"
            active={pathname.startsWith("/admin/gr-reports")}
            isOpen={openGroup === "GR Reports"}
            onToggle={() => handleToggle("GR Reports")}
          >
            <SidebarSubItem label="Add GR Report" href="/admin/gr-reports/add" active={pathname === "/admin/gr-reports/add"} />
            <SidebarSubItem label="Manage GR Reports" href="/admin/gr-reports/manage" active={pathname === "/admin/gr-reports/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("AAA Reports") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="AAA Reports"
            active={pathname.startsWith("/admin/aaa-reports")}
            isOpen={openGroup === "AAA Reports"}
            onToggle={() => handleToggle("AAA Reports")}
          >
            <SidebarSubItem label="Add AAA Report" href="/admin/aaa-reports/add" active={pathname === "/admin/aaa-reports/add"} />
            <SidebarSubItem label="Manage AAA Reports" href="/admin/aaa-reports/manage" active={pathname === "/admin/aaa-reports/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("IQAC Minutes") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="IQAC Minutes"
            active={pathname.startsWith("/admin/iqac-minutes")}
            isOpen={openGroup === "IQAC Minutes"}
            onToggle={() => handleToggle("IQAC Minutes")}
          >
            <SidebarSubItem label="Add IQAC Record" href="/admin/iqac-minutes/add" active={pathname === "/admin/iqac-minutes/add"} />
            <SidebarSubItem label="Manage IQAC Records" href="/admin/iqac-minutes/manage" active={pathname === "/admin/iqac-minutes/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Audit & Certification") && (
          <SidebarGroup
            icon={<FiShield className="w-4 h-4" />}
            label="Audit & Certs"
            active={pathname.startsWith("/admin/audit-certification")}
            isOpen={openGroup === "Audit & Certs"}
            onToggle={() => handleToggle("Audit & Certs")}
          >
            <SidebarSubItem label="Add Document" href="/admin/audit-certification/add" active={pathname === "/admin/audit-certification/add"} />
            <SidebarSubItem label="Manage Documents" href="/admin/audit-certification/manage" active={pathname === "/admin/audit-certification/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Collaboration & Linkages") && (
          <SidebarGroup
            icon={<FiLink className="w-4 h-4" />}
            label="Collabs & Linkages"
            active={pathname.startsWith("/admin/collaboration-linkages")}
            isOpen={openGroup === "Collabs & Linkages"}
            onToggle={() => handleToggle("Collabs & Linkages")}
          >
            <SidebarSubItem label="Add Collaboration" href="/admin/collaboration-linkages/add" active={pathname === "/admin/collaboration-linkages/add"} />
            <SidebarSubItem label="Manage Registry" href="/admin/collaboration-linkages/manage" active={pathname === "/admin/collaboration-linkages/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("AQAR Supporting Documents") && (
          <SidebarGroup
            icon={<FiFolder className="w-4 h-4" />}
            label="AQAR Supp. Docs"
            active={pathname.startsWith("/admin/aqar-supporting-docs")}
            isOpen={openGroup === "AQAR Supp. Docs"}
            onToggle={() => handleToggle("AQAR Supp. Docs")}
          >
            <SidebarSubItem label="Add Document" href="/admin/aqar-supporting-docs/add" active={pathname === "/admin/aqar-supporting-docs/add"} />
            <SidebarSubItem label="Manage Archives" href="/admin/aqar-supporting-docs/manage" active={pathname === "/admin/aqar-supporting-docs/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("AQAR Documents") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="AQAR Documents"
            active={pathname.startsWith("/admin/aqar-documents")}
            isOpen={openGroup === "AQAR Documents"}
            onToggle={() => handleToggle("AQAR Documents")}
          >
            <SidebarSubItem label="Add AQAR" href="/admin/aqar-documents/add" active={pathname === "/admin/aqar-documents/add"} />
            <SidebarSubItem label="Manage AQAR" href="/admin/aqar-documents/manage" active={pathname === "/admin/aqar-documents/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("NIRF") && (
          <SidebarGroup
            icon={<FiAward className="w-4 h-4" />}
            label="NIRF"
            active={pathname.startsWith("/admin/nirf")}
            isOpen={openGroup === "NIRF"}
            onToggle={() => handleToggle("NIRF")}
          >
            <SidebarSubItem label="Add NIRF" href="/admin/nirf/add" active={pathname === "/admin/nirf/add"} />
            <SidebarSubItem label="Manage NIRF" href="/admin/nirf/manage" active={pathname === "/admin/nirf/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("ARIIA Report") && (
          <SidebarGroup
            icon={<FiAward className="w-4 h-4" />}
            label="ARIIA Report"
            active={pathname.startsWith("/admin/ariia-report")}
            isOpen={openGroup === "ARIIA Report"}
            onToggle={() => handleToggle("ARIIA Report")}
          >
            <SidebarSubItem label="Add Report" href="/admin/ariia-report/add" active={pathname === "/admin/ariia-report/add"} />
            <SidebarSubItem label="Manage Reports" href="/admin/ariia-report/manage" active={pathname === "/admin/ariia-report/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("SSR Supporting Doc") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="SSR Docs"
            active={pathname.startsWith("/admin/naac-docs")}
            isOpen={openGroup === "SSR Docs"}
            onToggle={() => handleToggle("SSR Docs")}
          >
            <SidebarSubItem label="Add Doc" href="/admin/naac-docs/add" active={pathname === "/admin/naac-docs/add"} />
            <SidebarSubItem label="Manage Docs" href="/admin/naac-docs/manage" active={pathname === "/admin/naac-docs/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("NAAC Certificate") && (
          <SidebarGroup
            icon={<FiAward className="w-4 h-4" />}
            label="NAAC Certs"
            active={pathname.startsWith("/admin/naac-certificates")}
            isOpen={openGroup === "NAAC Certs"}
            onToggle={() => handleToggle("NAAC Certs")}
          >
            <SidebarSubItem label="Add Certificate" href="/admin/naac-certificates/add" active={pathname === "/admin/naac-certificates/add"} />
            <SidebarSubItem label="Manage Certificates" href="/admin/naac-certificates/manage" active={pathname === "/admin/naac-certificates/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("DVV Documents") && (
          <SidebarGroup
            icon={<FiFileText className="w-4 h-4" />}
            label="DVV Documents"
            active={pathname.startsWith("/admin/dvv-documents")}
            isOpen={openGroup === "DVV Documents"}
            onToggle={() => handleToggle("DVV Documents")}
          >
            <SidebarSubItem label="Add DVV Doc" href="/admin/dvv-documents/add" active={pathname === "/admin/dvv-documents/add"} />
            <SidebarSubItem label="Manage DVV Docs" href="/admin/dvv-documents/manage" active={pathname === "/admin/dvv-documents/manage"} />
          </SidebarGroup>
        )}


        {/* --- ADMINISTRATION --- */}
        <SidebarCategory label="Administration" />

        {hasPermission("Downloads") && (
          <SidebarGroup
            icon={<FiDownload className="w-4 h-4" />}
            label="Downloads"
            active={pathname.startsWith("/admin/downloads")}
            isOpen={openGroup === "Downloads"}
            onToggle={() => handleToggle("Downloads")}
          >
            <SidebarSubItem label="Add Download" href="/admin/downloads/add" active={pathname === "/admin/downloads/add"} />
            <SidebarSubItem label="Manage Downloads" href="/admin/downloads/manage" active={pathname === "/admin/downloads/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Tenders") && (
          <SidebarGroup
            icon={<FiBriefcase className="w-4 h-4" />}
            label="Tenders"
            active={pathname.startsWith("/admin/tenders")}
            isOpen={openGroup === "Tenders"}
            onToggle={() => handleToggle("Tenders")}
          >
            <SidebarSubItem label="Add Tender" href="/admin/tenders/add" active={pathname === "/admin/tenders/add"} />
            <SidebarSubItem label="Manage Tenders" href="/admin/tenders/manage" active={pathname === "/admin/tenders/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("Activities") && (
          <SidebarGroup
            icon={<FiActivity className="w-4 h-4" />}
            label="Activities"
            active={pathname.startsWith("/admin/activities")}
            isOpen={openGroup === "Activities"}
            onToggle={() => handleToggle("Activities")}
          >
            <SidebarSubItem label="Add Activity" href="/admin/activities/add" active={pathname === "/admin/activities/add"} />
            <SidebarSubItem label="Manage Activities" href="/admin/activities/manage" active={pathname === "/admin/activities/manage"} />
          </SidebarGroup>
        )}

        {hasPermission("User Management") && (
          <SidebarGroup
            icon={<FiUsers className="w-4 h-4" />}
            label="User Management"
            active={pathname.startsWith("/admin/users")}
            isOpen={openGroup === "User Management"}
            onToggle={() => handleToggle("User Management")}
          >
            <SidebarSubItem label="Add User" href="/admin/users/add" active={pathname === "/admin/users/add"} />
            <SidebarSubItem label="Manage Users" href="/admin/users/manage" active={pathname === "/admin/users/manage"} />
          </SidebarGroup>
        )}

      </nav>

      {/* FOOTER */}

    </aside >
  );
}

/* ---------------- HELPER COMPONENTS ---------------- */

function SidebarCategory({ label }) {
  return (
    <div className="px-3 mt-4 mb-2">
      <h3 className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold opacity-80">
        {label}
      </h3>
    </div>
  );
}

function SidebarItem({ icon, label, href, active }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm
        ${active ? "bg-white/20 text-white font-medium" : "hover:bg-white/10 text-blue-100"}
      `}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}

function SidebarGroup({ icon, label, children, active, isOpen, onToggle }) {
  return (
    <div>
      <button
        onClick={onToggle}
        className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition text-sm
          ${active ? "bg-white/10 text-white font-medium" : "hover:bg-white/10 text-blue-100"}
        `}
      >
        <div className="flex items-center gap-3">
          {icon}
          <span>{label}</span>
        </div>
        <FiChevronDown
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="ml-9 mt-1 space-y-1">
          {children}
        </div>
      )}
    </div>
  );
}

function SidebarSubItem({ label, href, active }) {
  return (
    <Link
      href={href}
      className={`block px-3 py-1.5 rounded-md text-xs transition
        ${active ? "text-white font-medium bg-white/10" : "text-blue-200 hover:text-white hover:bg-white/5"}
      `}
    >
      {label}
    </Link>
  );
}
