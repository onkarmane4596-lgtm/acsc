"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/user");
      const data = await res.json();
      if (data.success) {
        setUsers(data.data);
      } else {
        console.error("Failed to fetch users:", data.error);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/admin/user/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        
        if (data.success || res.ok) { // Check both for robustness
          Swal.fire("Deleted!", "User has been deleted.", "success");
          fetchUsers(); // Refresh list
        } else {
          Swal.fire("Error", data.error || "Failed to delete user", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading users...</div>;
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Manage Users</h1>
        <Link 
          href="/admin/users/add" 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
        >
          <FiPlus /> Add User
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
              <tr>
                <th className="p-4 border-b">Name</th>
                <th className="p-4 border-b">Contact Info</th>
                <th className="p-4 border-b">Role</th>
                <th className="p-4 border-b">Department</th>
                <th className="p-4 border-b">Permissions</th>
                <th className="p-4 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-gray-900">{user.name}</td>
                    <td className="p-4">
                      <div className="text-sm text-gray-800">{user.email}</div>
                      <div className="text-xs text-gray-500">{user.phone}</div>
                    </td>
                    <td className="p-4 text-sm text-gray-700">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {user.role ? user.role.toUpperCase() : 'STAFF'}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-700">
                      {user.dept_name || "-"}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {(() => {
                          try {
                            const perms = typeof user.permissions === 'string' 
                              ? JSON.parse(user.permissions) 
                              : user.permissions || [];
                            
                            if (perms.length === 0) return <span className="text-xs text-gray-400">None</span>;
                            
                            // Show first 3 permissions, then +X more
                            const displayPerms = perms.slice(0, 3);
                            const remaining = perms.length - 3;
                            
                            return (
                              <>
                                {displayPerms.map((p, i) => (
                                  <span key={i} className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full border border-blue-100">
                                    {p}
                                  </span>
                                ))}
                                {remaining > 0 && (
                                  <span className="text-[10px] text-gray-500 font-medium px-1">
                                    +{remaining} more
                                  </span>
                                )}
                              </>
                            );
                          } catch (e) {
                            return <span className="text-xs text-red-400">Error parsing</span>;
                          }
                        })()}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                        {/* Edit functionality to be implemented */}
                        <Link 
                            href={`/admin/users/edit/${user.id}`}
                            className="p-2 text-gray-400 hover:text-blue-600 transition"
                            title="Edit User"
                        >
                            <FiEdit2 size={18} />
                        </Link>
                        <button 
                            onClick={() => handleDelete(user.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition"
                            title="Delete User"
                        >
                            <FiTrash2 size={18} />
                        </button>
                    </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
