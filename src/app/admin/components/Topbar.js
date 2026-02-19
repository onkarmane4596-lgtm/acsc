"use client";

import { useState, useEffect } from "react";
import { FiBell, FiUser, FiExternalLink, FiCheckCircle, FiLogOut, FiKey, FiChevronDown } from "react-icons/fi";
import Link from "next/link";
import ChangePasswordModal from "./ChangePasswordModal";
import Swal from "sweetalert2";

export default function Topbar() {
  const [alerts, setAlerts] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    try {
      const res = await fetch("/api/admin/iqac/alerts");
      if (!res.ok) {
        console.error("Failed to fetch alerts:", res.status, res.statusText);
        return;
      }
      const result = await res.json();
      if (result.success && Array.isArray(result.data)) {
        setAlerts(result.data.slice(0, 5)); // Limit to 5 for topbar
      } else {
        console.warn("Invalid alerts format:", result);
        setAlerts([]);
      }
    } catch (error) {
      console.error("Error fetching alerts in Topbar:", error);
      // Don't crash the component, just set empty alerts
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 30000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = alerts.filter(a => !a.is_read).length;

  const markAsRead = async (id) => {
    try {
      const res = await fetch("/api/admin/iqac/alerts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        fetchAlerts();
      }
    } catch (error) {
      console.error("Error marking alert as read:", error);
    }
  };

  const markAllRead = async () => {
    try {
      const res = await fetch("/api/admin/iqac/alerts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true })
      });
      if (res.ok) {
        fetchAlerts();
      }
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your session.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await fetch("/api/logout", { method: "POST" });
          window.location.replace("/admin/login");
        } catch (e) {
          console.error("Logout failed", e);
          window.location.replace("/admin/login");
        }
      }
    });
  };

  return (
    <header className="h-14 bg-white shadow flex items-center justify-between px-6 z-20 relative">
      <h1 className="font-semibold text-gray-700">Admin Dashboard</h1>

      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FiBell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Details Dropdown */}
          {showDropdown && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setShowDropdown(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 bg-gray-50 border-b flex items-center justify-between">
                  <h3 className="font-bold text-gray-800">Recent Alerts</h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-[350px] overflow-y-auto">
                  {alerts.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">
                      <FiBell className="mx-auto mb-2 opacity-20" size={32} />
                      <p className="text-sm">No alerts yet</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-50">
                      {alerts.map((alert) => (
                        <div
                          key={alert.id}
                          className={`p-4 hover:bg-gray-50 transition-colors group ${!alert.is_read ? "bg-blue-50/30" : ""}`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <p className="text-sm text-gray-700 font-semibold leading-snug">
                              {alert.title}
                            </p>
                            {!alert.is_read && (
                              <button
                                onClick={() => markAsRead(alert.id)}
                                className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Mark as read"
                              >
                                <FiCheckCircle size={14} />
                              </button>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-[9px] font-black uppercase tracking-wider leading-none">
                              {alert.department || "General"}
                            </span>
                            <span className="text-[9px] text-gray-300 font-bold uppercase tracking-tight">
                              {new Date(alert.created_at).toLocaleString()}
                            </span>
                          </div>
                          <a
                            href={alert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#234E70] hover:underline"
                            onClick={() => !alert.is_read && markAsRead(alert.id)}
                          >
                            <FiExternalLink size={12} />
                            View Document
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/admin/alerts"
                  className="block p-3 text-center text-xs font-black text-gray-500 hover:bg-gray-50 border-t uppercase tracking-[0.2em]"
                  onClick={() => setShowDropdown(false)}
                >
                  View All Alerts
                </Link>
              </div>
            </>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative border-l border-gray-200 pl-4">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-3 group hover:bg-gray-50 p-1.5 pr-3 rounded-full transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#234E70] to-[#0097B2] flex items-center justify-center text-white shadow-sm group-hover:shadow transition-shadow">
              <FiUser size={18} />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-black uppercase text-gray-400 tracking-wider leading-none mb-1">IQAC ADMIN</p>
              <p className="text-sm font-bold text-gray-700 leading-none">Administrator</p>
            </div>
            <FiChevronDown className={`text-gray-400 transition-transform ${showUserDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showUserDropdown && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setShowUserDropdown(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 py-1">
                <div className="px-4 py-3 border-b border-gray-50 sm:hidden">
                  <p className="text-xs font-black uppercase text-gray-400 tracking-wider leading-none mb-1">Signed in as</p>
                  <p className="text-sm font-bold text-gray-700 truncate">Administrator</p>
                </div>

                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    setShowPasswordModal(true);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 flex items-center gap-2 transition-colors"
                >
                  <FiKey size={16} />
                  Change Password
                </button>

                <div className="border-t border-gray-50 my-1"></div>

                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                >
                  <FiLogOut size={16} />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <ChangePasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />
    </header>
  );
}
