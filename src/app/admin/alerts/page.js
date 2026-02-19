"use client";

import { useState, useEffect } from "react";
import {
    FiBell,
    FiCheckCircle,
    FiTrash2,
    FiExternalLink,
    FiFilter,
    FiRefreshCw
} from "react-icons/fi";

export default function AlertsPage() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all"); // all, unread, read

    const fetchAlerts = async () => {
        setLoading(true);
        try {
            console.log("Frontend fetching alerts...");
            const res = await fetch("/api/admin/iqac/alerts");
            const result = await res.json();
            console.log("Frontend alerts result:", result);
            if (result.success) {
                setAlerts(result.data);
            }
        } catch (error) {
            console.error("Error fetching alerts:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAlerts();
    }, []);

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
        if (!confirm("Mark all alerts as read?")) return;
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

    const filteredAlerts = alerts.filter(a => {
        if (filter === "unread") return !a.is_read;
        if (filter === "read") return a.is_read;
        return true;
    });

    return (
        <div className="max-w-6xl mx-auto p-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-800 uppercase tracking-tight flex items-center gap-3">
                        <FiBell className="text-[#234E70]" />
                        IQAC Alerts
                    </h1>
                    <p className="text-gray-500 font-bold mt-1 uppercase text-xs tracking-[0.2em]">Manage department upload notifications</p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchAlerts}
                        className="p-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                        title="Refresh"
                    >
                        <FiRefreshCw className={loading ? "animate-spin" : ""} size={20} />
                    </button>
                    <button
                        onClick={markAllRead}
                        className="px-6 py-2.5 bg-[#234E70] text-white rounded-xl font-bold text-sm hover:bg-[#1a3a54] transition-all shadow-lg shadow-[#234E70]/20 active:scale-95"
                    >
                        Mark All Read
                    </button>
                </div>
            </header>

            {/* Filters */}
            <div className="flex items-center gap-2 mb-6 bg-white p-1.5 rounded-2xl border w-fit shadow-sm">
                {["all", "unread", "read"].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === f
                            ? "bg-[#234E70] text-white shadow-md shadow-[#234E70]/20"
                            : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Alerts List */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
                {loading ? (
                    <div className="p-20 flex justify-center">
                        <div className="w-12 h-12 border-4 border-[#234E70] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : filteredAlerts.length === 0 ? (
                    <div className="p-20 text-center text-gray-400">
                        <FiBell size={64} strokeWidth={1} className="mx-auto mb-4 opacity-10" />
                        <p className="text-xl font-bold uppercase tracking-widest">No alerts found</p>
                        <p className="mt-2 font-medium">Notifications will appear here when departments upload files.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-50">
                        {filteredAlerts.map((alert) => (
                            <div
                                key={alert.id}
                                className={`p-6 hover:bg-gray-50/80 transition-all flex items-start justify-between gap-6 group ${!alert.is_read ? "border-l-4 border-l-[#0097B2] bg-blue-50/30" : ""}`}
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="px-3 py-1 bg-[#234E70]/5 text-[#234E70] rounded-full text-[10px] font-black uppercase tracking-widest leading-none border border-[#234E70]/10">
                                            {alert.department || "General"}
                                        </span>
                                        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">
                                            {new Date(alert.created_at).toLocaleString()}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 leading-tight mb-3">
                                        {alert.title}
                                    </h3>
                                    <div className="flex items-center gap-4">
                                        <a
                                            href={alert.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#234E70] text-[#234E70] rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#234E70] hover:text-white transition-all shadow-sm shadow-[#234E70]/10"
                                            onClick={() => !alert.is_read && markAsRead(alert.id)}
                                        >
                                            <FiExternalLink size={14} />
                                            View Document
                                        </a>
                                        {!alert.is_read && (
                                            <button
                                                onClick={() => markAsRead(alert.id)}
                                                className="flex items-center gap-2 text-[#0097B2] text-xs font-black uppercase tracking-widest hover:text-[#234E70] transition-colors"
                                            >
                                                <FiCheckCircle size={16} />
                                                Mark as read
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
