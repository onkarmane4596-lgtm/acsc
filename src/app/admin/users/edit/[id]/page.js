
"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";

const PERMISSIONS_LIST = [
  "Dashboard",
  "File Manager",
  "Faculty",
  "Notices",
  "Event",
  "Announcements",
  "Gallery",
  "Popups",
  "Newspapers",
  "GR Reports",
  "AAA Reports",
  "IQAC Minutes",
  "Audit & Certification",
  "Collaboration & Linkages",
  "AQAR Supporting Documents",
  "Downloads",
  "Tenders",
  "Activities",
  "NIRF",
  "AQAR Documents",
  "Academic Calendar",
  "User Management",
  "ARIIA Report",
  "SSR Supporting Doc",
  "NAAC Certificate",
  "DVV Documents",
  "FAQs",
  "Testimonials",
  "Home Slider",
  "Departments",
];

export default function EditUser() {
  const router = useRouter();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    dept_name: "",
    role: "staff",
    password: "", // Optional update
    confirmPassword: "",
    permissions: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const res = await fetch(`/api/admin/user/${id}`);
      const data = await res.json();
      if (data.success) {
        const user = data.data;
        let perms = [];
        try {
            perms = typeof user.permissions === 'string' ? JSON.parse(user.permissions) : user.permissions;
        } catch (e) { perms = []; }

        setFormData({
          name: user.name,
          phone: user.phone || "",
          email: user.email,
          dept_name: user.dept_name || "",
          role: user.role || "staff",
          password: "",
          confirmPassword: "",
          permissions: perms || [],
        });
      } else {
        Swal.fire("Error", "User not found", "error");
        router.push("/admin/users/manage");
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
        const newData = { ...prev, [name]: value };
        
        // Auto-select permissions if Role is Admin
        if (name === "role") {
            if (value === "admin") {
                newData.permissions = PERMISSIONS_LIST;
            } 
            // Optional: clear permissions if switching to staff? 
            // The user requirement "if selected the admin then auto selected all menus" implies immediate action.
            // When switching BACK to staff, maybe we keep them or clear them. 
            // Let's clear them to be distinct, or keep them custom. 
            // For now, let's clear them to match "Add" page behavior which feels intuitive for a "reset".
            else {
                 newData.permissions = [];
            }
        }
        return newData;
    });
  };

  const handlePermissionChange = (permission) => {
    setFormData((prev) => {
      const permissions = prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission];
      return { ...prev, permissions };
    });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setFormData((prev) => ({ ...prev, permissions: PERMISSIONS_LIST }));
    } else {
      setFormData((prev) => ({ ...prev, permissions: [] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }
    if (formData.permissions.length === 0) {
        Swal.fire("Error", "Please select at least one permission", "error");
        return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/user/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          dept_name: formData.dept_name,
          role: formData.role,
          password: formData.password, // Send only if updating
          permissions: formData.permissions,
        }),
      });

      const data = await res.json();
      if (data.success) {
        Swal.fire("Success", "User updated successfully", "success");
        router.push("/admin/users/manage");
      } else {
        Swal.fire("Error", data.error || "Failed to update user", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading user details...</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Edit User</h1>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department Name</label>
              <input
                type="text"
                name="dept_name"
                value={formData.dept_name}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              >
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">New Password (Optional)</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="Leave blank to keep current"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="Confirm only if changing"
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <label className="block text-sm font-medium text-gray-700">Permissions (Access Rights)</label>
              <label className="flex items-center space-x-2 text-sm text-blue-600 cursor-pointer hover:text-blue-800">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={formData.permissions.length === PERMISSIONS_LIST.length}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Select All</span>
              </label>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-lg">
              {PERMISSIONS_LIST.map((perm) => (
                <label key={perm} className="flex items-center space-x-2 p-2 hover:bg-white rounded cursor-pointer transition">
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(perm)}
                    onChange={() => handlePermissionChange(perm)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{perm}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => router.push("/admin/users/manage")}
              className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
