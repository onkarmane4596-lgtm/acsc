"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiBell,
  FiUser,
  FiLogOut,
  FiSettings,
  FiKey,
  FiChevronDown
} from "react-icons/fi";
import Swal from "sweetalert2";
// Ensure SweetAlert styles are loaded
import 'sweetalert2/dist/sweetalert2.min.css';

export default function Topbar() {
  const router = useRouter();
  const [department, setDepartment] = useState(null);
  const [isProfileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const deptData = localStorage.getItem("department");
    if (deptData) {
      setDepartment(JSON.parse(deptData));
    }
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: 'Sign Out?',
      text: "You will be redirected to the login page.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0f172a', // Slate-900
      cancelButtonColor: '#ef4444',  // Red-500
      confirmButtonText: 'Yes, Sign Out',
      background: '#fff',
      // Fix for Z-Index issues
      didOpen: () => {
        const container = Swal.getContainer();
        if (container) container.style.zIndex = '99999';
      },
      customClass: {
        popup: 'rounded-xl shadow-xl border border-gray-100',
        title: 'text-slate-800 font-bold',
        htmlContainer: 'text-slate-500'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("department");
        document.cookie = "dept_session=; path=/; max-age=0";
        document.cookie = "dept_name=; path=/; max-age=0";
        router.push("/department/login");
      }
    });
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm">
      {/* Left: Branding */}
      <div className="flex items-center gap-3">
        <div className="md:hidden">
          {/* Mobile Menu Trigger Placeholder */}
          <div className="w-8 h-8 bg-slate-100 rounded-md"></div>
        </div>
        <h1 className="font-bold text-slate-800 text-lg hidden md:block">
          {department?.depart_name || "Department Portal"}
        </h1>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">

        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
          <FiBell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-slate-200"></div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 hover:bg-slate-50 pl-2 pr-3 py-1.5 rounded-full border border-transparent hover:border-slate-100 transition-all duration-200 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-shadow">
              <span className="font-bold text-sm">
                {(department?.user_name || "D").charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="hidden md:flex flex-col items-start">
              <span className="text-sm font-semibold text-slate-700 leading-tight group-hover:text-blue-600 transition-colors">
                {department?.user_name || "Account"}
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Admin
              </span>
            </div>
            <FiChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden transform origin-top-right animate-fade-in-down z-50">

              {/* Dropdown Header */}
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Signed in as</p>
                <p className="text-sm font-bold text-slate-800 truncate" title={department?.depart_name}>
                  {department?.depart_name || "Department"}
                </p>
                <p className="text-xs text-slate-500 truncate mt-0.5">ID: #{department?.dept_id}</p>
              </div>

              {/* Menu Items */}
              <div className="p-2 space-y-1">
                <Link
                  href="/department/profile"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group"
                  onClick={() => setProfileOpen(false)}
                >
                  <FiUser className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                  My Profile
                </Link>

                <Link
                  href="/department/profile"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group"
                  onClick={() => setProfileOpen(false)}
                >
                  <FiKey className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                  Update Password
                </Link>

                <div className="h-px bg-slate-100 my-1 mx-2"></div>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors group"
                >
                  <FiLogOut className="w-4 h-4 text-red-400 group-hover:text-red-500" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlay to close dropdown on outside click */}
      {isProfileOpen && (
        <div className="fixed inset-0 z-30" onClick={() => setProfileOpen(false)}></div>
      )}
    </header>
  );
}
