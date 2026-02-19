"use client";

import { useEffect, useState } from "react";
import {
  FiUsers,
  FiLayers,
  FiFileText,
  FiImage,
  FiBell,
  FiActivity,
  FiArrowUp,
  FiArrowRight
} from "react-icons/fi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    departments: 0,
    faculty: 0,
    news: 0,
    notices: 0,
    users: 0,
    gallery: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentAlerts, setRecentAlerts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, alertsRes] = await Promise.all([
          fetch("/api/admin/stats"),
          fetch("/api/admin/iqac/alerts")
        ]);

        if (statsRes.ok) {
          try {
            const data = await statsRes.json();
            setStats(data);
          } catch (e) {
            console.error("Failed to parse stats JSON", e);
          }
        } else {
          console.error("Stats API failed:", statsRes.status, statsRes.statusText);
        }

        if (alertsRes.ok) {
          try {
            const data = await alertsRes.json();
            if (data.success) {
              setRecentAlerts(data.data.slice(0, 5));
            }
          } catch (e) {
            console.error("Failed to parse alerts JSON", e);
            // If HTML is returned, we can log it (optional, but good for debugging)
            // const text = await alertsRes.text(); console.error(text);
          }
        } else {
          console.error("Alerts API failed:", alertsRes.status, alertsRes.statusText);
        }

      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Data for Charts
  const barChartData = [
    { name: 'Departments', count: stats.departments },
    { name: 'Faculty', count: stats.faculty },
    { name: 'Notices', count: stats.notices },
    { name: 'News', count: stats.news },
  ];

  const pieChartData = [
    { name: 'Faculty', value: stats.faculty },
    { name: 'Admin Users', value: stats.users },
    { name: 'Departments', value: stats.departments },
  ];

  const COLORS = ['#0097B2', '#FFBB28', '#FF8042', '#00C49F'];

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#234E70]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
          <p className="text-slate-500 text-sm">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium px-3 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            System Online
          </span>
          <p className="text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Departments"
          value={stats.departments}
          icon={<FiLayers className="w-6 h-6 text-white" />}
          trend="+2 New"
          color="from-blue-500 to-blue-600"
          link="/admin/departments"
        />
        <StatCard
          title="Faculty Members"
          value={stats.faculty}
          icon={<FiUsers className="w-6 h-6 text-white" />}
          trend="+5%"
          color="from-purple-500 to-purple-600"
          link="/admin/faculty"
        />
        <StatCard
          title="Active Notices"
          value={stats.notices}
          icon={<FiBell className="w-6 h-6 text-white" />}
          trend="Updated"
          color="from-orange-400 to-orange-500"
          link="/admin/notices"
        />
        <StatCard
          title="Gallery Images"
          value={stats.gallery}
          icon={<FiImage className="w-6 h-6 text-white" />}
          trend="+12"
          color="from-emerald-400 to-emerald-500"
          link="/admin/gallery"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-slate-800">Platform Analytics</h3>
            <select className="text-xs border-slate-200 rounded-lg text-slate-500">
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#234E70" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart / Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Distribution</h3>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="block text-2xl font-bold text-slate-800">{stats.faculty + stats.users}</span>
              <span className="text-xs text-slate-500">Total Users</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {pieChartData.map((entry, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  <span className="text-slate-600">{entry.name}</span>
                </div>
                <span className="font-medium text-slate-800">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-800">Recent Activity</h3>
            <Link href="/admin/alerts" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</Link>
          </div>

          <div className="space-y-4">
            {recentAlerts.length === 0 ? (
              <p className="text-sm text-gray-500 italic p-4 text-center">No recent alerts found.</p>
            ) : (
              recentAlerts.map((alert) => (
                <div key={alert.id} className="flex gap-4 items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-1">
                    <FiActivity className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{alert.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{alert.description || `New update in ${alert.department}`}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{new Date(alert.created_at).toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-[#234E70] to-[#1a3b55] rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <FiActivity className="w-32 h-32" />
          </div>

          <h3 className="font-bold text-lg mb-2 relative z-10">Quick Actions</h3>
          <p className="text-blue-200 text-sm mb-6 relative z-10 max-w-[80%]">Manage your portal efficiently with these shortcuts.</p>

          <div className="grid grid-cols-2 gap-3 relative z-10">
            <Link href="/admin/notices/add" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-lg transition-colors flex flex-col items-center justify-center text-center group">
              <FiBell className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium">Add Notice</span>
            </Link>
            <Link href="/admin/departments/add" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-lg transition-colors flex flex-col items-center justify-center text-center group">
              <FiLayers className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium">New Dept</span>
            </Link>
            <Link href="/admin/faculty/add" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-lg transition-colors flex flex-col items-center justify-center text-center group">
              <FiUsers className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium">Add Faculty</span>
            </Link>
            <Link href="/admin/gallery/add" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-lg transition-colors flex flex-col items-center justify-center text-center group">
              <FiImage className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium">Gallery</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend, color, link }) {
  return (
    <Link href={link || "#"} className="block group">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1">
        <div className="flex justify-between items-start mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg shadow-blue-500/20`}>
            {icon}
          </div>
          <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center">
            <FiArrowUp className="mr-1" /> {trend}
          </span>
        </div>
        <div>
          <h4 className="text-slate-500 text-sm font-medium mb-1">{title}</h4>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-slate-800">{value}</h2>
            <FiArrowRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
          </div>
        </div>
      </div>
    </Link>
  );
}
