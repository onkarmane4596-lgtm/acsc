"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  FiAward,
  FiBookOpen,
  FiChevronDown,
  FiHome,
  FiImage,
  FiInfo,
  FiLayers,
  FiUsers,
  FiCalendar,
  FiMic,
  FiUser
} from "react-icons/fi";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [department, setDepartment] = useState(null);

  useEffect(() => {
    const deptData = localStorage.getItem("department");
    if (deptData) {
      setDepartment(JSON.parse(deptData));
    }
  }, []);

  return (
    <aside className="w-64 h-screen bg-gradient-to-b from-[#234E70] to-[#0097B2] text-white flex flex-col shadow-2xl fixed z-50 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">

      {/* HEADER */}
      <div className="p-4 border-b border-white/20 flex-shrink-0 sticky top-0 bg-[#234E70] z-10 backdrop-blur-md">
        <h2 className="text-l font-bold mb-1 tracking-wide">
          Department Portal
        </h2>
        {/* <p className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold opacity-80 truncate">
          {department?.depart_name || "Admin Panel"}
        </p> */}
      </div>

      {/* MENU */}
      <nav className="flex-1 p-4 space-y-1">

        <SidebarCategory label="Core Administration" />

        <SidebarItem
          icon={<FiHome />}
          label="Dashboard"
          href="/department/dashboard"
          active={pathname === "/department/dashboard"}
        />

        <SidebarGroup
          icon={<FiInfo />}
          label="About Department"
          active={pathname.startsWith("/department/about")}
        >
          <SidebarSubItem
            label="Add Image"
            href="/department/about/addImage"
            active={pathname === "/department/about/addImage"}
          />
          <SidebarSubItem
            label="Add Text"
            href="/department/about/addtext"
            active={pathname === "/department/about/addtext"}
          />
          <SidebarSubItem
            label="Manage"
            href="/department/about/manage"
            active={pathname === "/department/about/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiUsers />}
          label="Faculty Management"
          active={pathname.startsWith("/department/faculty")}
        >
          <SidebarSubItem
            label="Add Faculty"
            href="/department/faculty/addFaculty"
            active={pathname === "/department/faculty/addFaculty"}
          />
          <SidebarSubItem
            label="Manage Faculty"
            href="/department/faculty/manage"
            active={pathname === "/department/faculty/manage"}
          />
        </SidebarGroup>


        <SidebarCategory label="Academics & Curriculum" />

        <SidebarGroup
          icon={<FiCalendar />}
          label="Academic Calendar"
          active={pathname.startsWith("/department/academic-calendar")}
        >
          <SidebarSubItem
            label="Add New"
            href="/department/academic-calendar/add"
            active={pathname === "/department/academic-calendar/add"}
          />
          <SidebarSubItem
            label="Manage"
            href="/department/academic-calendar/manage"
            active={pathname === "/department/academic-calendar/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiBookOpen />}
          label="Syllabus & Workload"
          active={pathname.startsWith("/department/syllabus-workload")}
        >
          <SidebarSubItem
            label="Add Syllabus"
            href="/department/syllabus-workload/add"
            active={pathname === "/department/syllabus-workload/add"}
          />
          <SidebarSubItem
            label="Manage Syllabus"
            href="/department/syllabus-workload/manage"
            active={pathname === "/department/syllabus-workload/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiBookOpen />}
          label="Diploma Courses"
          active={pathname.startsWith("/department/diploma-course")}
        >
          <SidebarSubItem
            label="Add Diploma Course"
            href="/department/diploma-course/add"
            active={pathname === "/department/diploma-course/add"}
          />
          <SidebarSubItem
            label="Manage Diploma Courses"
            href="/department/diploma-course/manage"
            active={pathname === "/department/diploma-course/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiBookOpen />}
          label="Skill Courses"
          active={pathname.startsWith("/department/skill-course")}
        >
          <SidebarSubItem
            label="Add Skill Course"
            href="/department/skill-course/add"
            active={pathname === "/department/skill-course/add"}
          />
          <SidebarSubItem
            label="Manage Skill Courses"
            href="/department/skill-course/manage"
            active={pathname === "/department/skill-course/manage"}
          />
        </SidebarGroup>


        <SidebarCategory label="Student Affairs" />

        <SidebarGroup
          icon={<FiUsers />}
          label="Student Activities"
          active={pathname.startsWith("/department/student-centric-activities")}
        >
          <SidebarSubItem
            label="Add Activity"
            href="/department/student-centric-activities/add"
            active={pathname === "/department/student-centric-activities/add"}
          />
          <SidebarSubItem
            label="Manage Activities"
            href="/department/student-centric-activities/manage"
            active={pathname === "/department/student-centric-activities/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiUsers />}
          label="Ph.D Candidates"
          active={pathname.startsWith("/department/phd-candidates")}
        >
          <SidebarSubItem
            label="Add Candidate"
            href="/department/phd-candidates/add"
            active={pathname === "/department/phd-candidates/add"}
          />
          <SidebarSubItem
            label="Manage Candidates"
            href="/department/phd-candidates/manage"
            active={pathname === "/department/phd-candidates/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiUsers />}
          label="Placement & Higher Ed."
          active={pathname.startsWith("/department/placement-education")}
        >
          <SidebarSubItem
            label="Add Data"
            href="/department/placement-education/add"
            active={pathname === "/department/placement-education/add"}
          />
          <SidebarSubItem
            label="Manage Data"
            href="/department/placement-education/manage"
            active={pathname === "/department/placement-education/manage"}
          />
          <SidebarSubItem
            label="Add Student Profile"
            href="/department/placed-students/add"
            active={pathname === "/department/placed-students/add"}
          />
          <SidebarSubItem
            label="Manage Profiles"
            href="/department/placed-students/manage"
            active={pathname === "/department/placed-students/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiAward />}
          label="Achievements"
          active={pathname.startsWith("/department/achievements")}
        >
          <SidebarSubItem
            label="Add Achievement"
            href="/department/achievements/add"
            active={pathname === "/department/achievements/add"}
          />
          <SidebarSubItem
            label="Manage Achievement"
            href="/department/achievements/manage"
            active={pathname === "/department/achievements/manage"}
          />
        </SidebarGroup>


        <SidebarCategory label="Research & Events" />

        <SidebarGroup
          icon={<FiBookOpen />}
          label="Research & Publications"
          active={pathname.startsWith("/department/research-publications")}
        >
          <SidebarSubItem
            label="Add Publication"
            href="/department/research-publications/add"
            active={pathname === "/department/research-publications/add"}
          />
          <SidebarSubItem
            label="Manage Publications"
            href="/department/research-publications/manage"
            active={pathname === "/department/research-publications/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiMic />}
          label="Workshops & Conferences"
          active={pathname.startsWith("/department/workshops-conferences")}
        >
          <SidebarSubItem
            label="Add Workshop"
            href="/department/workshops-conferences/add"
            active={pathname === "/department/workshops-conferences/add"}
          />
          <SidebarSubItem
            label="Manage Workshops"
            href="/department/workshops-conferences/manage"
            active={pathname === "/department/workshops-conferences/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiAward />}
          label="Extension Activities"
          active={pathname.startsWith("/department/extension-activities")}
        >
          <SidebarSubItem
            label="Add Activity"
            href="/department/extension-activities/add"
            active={pathname === "/department/extension-activities/add"}
          />
          <SidebarSubItem
            label="Manage Activities"
            href="/department/extension-activities/manage"
            active={pathname === "/department/extension-activities/manage"}
          />
        </SidebarGroup>


        <SidebarCategory label="Relations & Media" />

        <SidebarGroup
          icon={<FiLayers />}
          label="MoU / Linkages"
          active={pathname.startsWith("/department/mou-linkages")}
        >
          <SidebarSubItem
            label="Add Item"
            href="/department/mou-linkages/add"
            active={pathname === "/department/mou-linkages/add"}
          />
          <SidebarSubItem
            label="Manage Items"
            href="/department/mou-linkages/manage"
            active={pathname === "/department/mou-linkages/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiImage />}
          label="Photo Gallery"
          active={pathname.startsWith("/department/photo-gallery")}
        >
          <SidebarSubItem
            label="Add Photo"
            href="/department/photo-gallery/add"
            active={pathname === "/department/photo-gallery/add"}
          />
          <SidebarSubItem
            label="Manage Photos"
            href="/department/photo-gallery/manage"
            active={pathname === "/department/photo-gallery/manage"}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<FiUsers />}
          label="Advisory Committees"
          active={pathname.startsWith("/department/research-advisory") || pathname.startsWith("/department/industrial-advisory")}
        >
          <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-blue-200/60">Research Advisory</div>
          <SidebarSubItem
            label="Add RAC Member"
            href="/department/research-advisory/add"
            active={pathname === "/department/research-advisory/add"}
          />
          <SidebarSubItem
            label="Manage RAC"
            href="/department/research-advisory/manage"
            active={pathname === "/department/research-advisory/manage"}
          />

          <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-blue-200/60 mt-2">Industrial Advisory</div>
          <SidebarSubItem
            label="Add IAC Member"
            href="/department/industrial-advisory/add"
            active={pathname === "/department/industrial-advisory/add"}
          />
          <SidebarSubItem
            label="Manage IAC"
            href="/department/industrial-advisory/manage"
            active={pathname === "/department/industrial-advisory/manage"}
          />
        </SidebarGroup>

        <div className="h-12"></div> {/* Padding at bottom */}

      </nav>

    </aside>
  );
}

/* ---------------- CATEGORY HEADER ---------------- */
function SidebarCategory({ label }) {
  return (
    <div className="px-3 pt-6 pb-2 text-[10px] font-bold text-blue-200/70 uppercase tracking-widest border-t first:border-t-0 border-white/10 mt-2 first:mt-0">
      {label}
    </div>
  );
}

/* ---------------- SINGLE ITEM ---------------- */
function SidebarItem({ icon, label, href, active }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition mx-2
        ${active ? "bg-white/20 font-bold shadow-sm text-white" : "hover:bg-white/10 text-white/90"}
      `}
    >
      <div className={`${active ? "text-white" : "text-blue-100"}`}>{icon}</div>
      <span className="text-xs tracking-wide">{label}</span>
    </Link>
  );
}

/* ---------------- GROUP ITEM ---------------- */
function SidebarGroup({ icon, label, children, active }) {
  const [open, setOpen] = useState(active);

  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  return (
    <div className="mx-2">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition
          ${active ? "bg-white/10 font-semibold text-white" : "hover:bg-white/10 text-white/90"}
        `}
      >
        <div className="flex items-center gap-3">
          <div className={`${active ? "text-white" : "text-blue-100"}`}>{icon}</div>
          <span className="text-xs text-left leading-tight tracking-wide">{label}</span>
        </div>
        <FiChevronDown
          className={`transition-transform flex-shrink-0 w-3.5 h-3.5 ${open ? "rotate-180" : "text-white/50"}`}
        />
      </button>

      {open && (
        <div className="ml-9 mt-1 space-y-0.5 border-l border-white/20 pl-2 pb-1">
          {children}
        </div>
      )}
    </div>
  );
}

/* ---------------- SUB ITEM ---------------- */
function SidebarSubItem({ label, href, active }) {
  return (
    <Link
      href={href}
      className={`block px-3 py-1.5 rounded-lg text-[11px] transition
        ${active ? "bg-white/20 font-bold text-white shadow-sm" : "hover:bg-white/10 text-white/80"}
      `}
    >
      {label}
    </Link>
  );
}
