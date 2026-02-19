"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FiUser, FiLock, FiCheckCircle, FiShield, FiEye, FiEyeOff } from "react-icons/fi";

export default function ProfilePage() {
    const [department, setDepartment] = useState(null);
    const [passwords, setPasswords] = useState({
        current: "",
        new: "",
        confirm: ""
    });
    const [showPassword, setShowPassword] = useState({
        current: false,
        new: false,
        confirm: false
    });
    const [loading, setLoading] = useState(false);

    const toggleVisibility = (field) => {
        setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));
    };

    useEffect(() => {
        const deptData = localStorage.getItem("department");
        if (deptData) {
            setDepartment(JSON.parse(deptData));
        }
    }, []);

    const handleChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    const validatePassword = (password) => {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return regex.test(password);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (passwords.new !== passwords.confirm) {
            Swal.fire("Error", "New passwords do not match", "error");
            return;
        }

        if (!validatePassword(passwords.new)) {
            Swal.fire({
                icon: 'error',
                title: 'Weak Password',
                html: '<ul class="text-left text-sm space-y-1">' +
                    '<li>- At least 8 characters</li>' +
                    '<li>- One uppercase letter (A-Z)</li>' +
                    '<li>- One lowercase letter (a-z)</li>' +
                    '<li>- One number (0-9)</li>' +
                    '<li>- One special character (@$!%*?&)</li>' +
                    '</ul>',
                confirmButtonColor: "#0097B2"
            });
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/department/profile/update-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    dept_id: department.dept_id,
                    currentPassword: passwords.current,
                    newPassword: passwords.new
                })
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error);

            Swal.fire({
                title: "Success",
                text: "Password updated successfully.",
                icon: "success",
                confirmButtonColor: "#0097B2"
            });

            setPasswords({ current: "", new: "", confirm: "" });

        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-[#234E70] uppercase">
                        My Profile
                    </h1>
                    <div className="h-1 w-20 bg-[#0097B2] mt-2 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Profile Card */}
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-[#0097B2]">
                            <div className="w-24 h-24 bg-gradient-to-br from-[#234E70] to-[#0097B2] rounded-full mx-auto flex items-center justify-center text-white text-4xl mb-4 shadow-md">
                                <FiUser />
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 mb-1">{department?.depart_name}</h2>
                            <p className="text-sm text-gray-500 font-medium bg-gray-100 py-1 px-3 rounded-full inline-block">
                                @{department?.user_name}
                            </p>
                        </div>
                    </div>

                    {/* Password Update Form */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <FiShield className="text-[#0097B2]" /> Change Password
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword.current ? "text" : "password"}
                                            name="current"
                                            value={passwords.current}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none pr-10"
                                            placeholder="Enter current password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => toggleVisibility('current')}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0097B2]"
                                        >
                                            {showPassword.current ? <FiEyeOff /> : <FiEye />}
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword.new ? "text" : "password"}
                                                name="new"
                                                value={passwords.new}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none pr-10"
                                                placeholder="Enter new password"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => toggleVisibility('new')}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0097B2]"
                                            >
                                                {showPassword.new ? <FiEyeOff /> : <FiEye />}
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Confirm Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword.confirm ? "text" : "password"}
                                                name="confirm"
                                                value={passwords.confirm}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0097B2] focus:outline-none pr-10"
                                                placeholder="Confirm new password"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => toggleVisibility('confirm')}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0097B2]"
                                            >
                                                {showPassword.confirm ? <FiEyeOff /> : <FiEye />}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-cyan-50 p-4 rounded-xl text-xs text-cyan-800 space-y-1 border border-cyan-100">
                                    <p className="font-bold flex items-center gap-2"><FiLock /> Password Requirements:</p>
                                    <ul className="list-disc list-inside pl-1 space-y-0.5 opacity-80">
                                        <li>At least 8 characters long</li>
                                        <li>Must contain at least one uppercase letter (A-Z)</li>
                                        <li>Must contain at least one lowercase letter (a-z)</li>
                                        <li>Must contain at least one number (0-9)</li>
                                        <li>Must contain at least one special character (@$!%*?&)</li>
                                    </ul>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                                >
                                    {loading ? "Updating..." : "Update Password"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
