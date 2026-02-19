import { FiFileText, FiLayers, FiUsers } from "react-icons/fi";

export default function AdminDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Departments" value="12" icon={<FiLayers />} />
        <StatCard title="Faculty Members" value="85" icon={<FiUsers />} />
        <StatCard title="Documents" value="240+" icon={<FiFileText />} />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-[#234E70] text-white flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="text-gray-500 text-sm">{title}</div>
        <div className="text-2xl font-bold text-gray-800">{value}</div>
      </div>
    </div>
  );
}
