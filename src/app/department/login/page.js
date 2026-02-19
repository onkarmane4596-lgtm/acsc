"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaUser, FaLock, FaEye, FaEyeSlash, FaArrowRight, FaUniversity } from "react-icons/fa";
import Swal from "sweetalert2";

export default function DepartmentLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/department/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Store department info in localStorage
        localStorage.setItem("department", JSON.stringify(data.department));

        // Set cookies for session (24 hours)
        document.cookie = `dept_session=${data.department.dept_id}; path=/; max-age=86400`;
        document.cookie = `dept_name=${encodeURIComponent(data.department.depart_name)}; path=/; max-age=86400`;

        await Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Login successful",
          confirmButtonColor: "#234E70",
          timer: 1500,
          showConfirmButton: false,
        });

        router.push("/department/dashboard");
      } else {
        await Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: data.error || "Invalid credentials",
          confirmButtonColor: "#dc2626",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: "An error occurred. Please try again.",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex bg-slate-50">

      {/* 
        LEFT SIDE: Professional Branding / Image 
        Hidden on mobile, takes up 50% on large screens
        (Matches Admin Login Page Design)
      */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#234E70] relative overflow-hidden items-center justify-center">
        {/* Background Pattern/Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#234E70] to-[#0097B2] opacity-90 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center mix-blend-overlay opacity-40 z-0"></div>

        {/* Content Overlay */}
        <div className="relative z-20 text-white p-12 max-w-lg text-center">
          <div className="mb-6 mx-auto w-24 h-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm shadow-xl border border-white/20">
            <FaUniversity className="text-4xl text-[#FFAE50]" />
          </div>
          <h2 className="text-4xl font-bold font-serif mb-4 leading-tight">Department Portal</h2>
          <p className="text-lg text-blue-100 font-light">
            "ज्ञान, विज्ञान आणि सुसंस्कार यांसाठी शिक्षणप्रसार"
            <br />
            <span className="text-sm mt-2 block opacity-80">- शिक्षणमहर्षी डॉ. बापूजी साळुंखे</span>
          </p>
          <div className="mt-8 flex justify-center gap-2">
            <div className="h-1 w-12 bg-[#FFAE50] rounded-full"></div>
            <div className="h-1 w-4 bg-[#FFAE50]/50 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* 
        RIGHT SIDE: Login Form 
        Centered on mobile, 50% on desktop
      */}
      <div className="flex-1 flex flex-col justify-center items-center p-4 sm:p-12 lg:p-24 relative">
        {/* Mobile Header (Only visible on small screens) */}
        <div className="lg:hidden mb-8 text-center">
          <h1 className="text-2xl font-bold text-[#234E70] mb-2">Nagthane College</h1>
          <p className="text-sm text-gray-500">Department Portal</p>
        </div>

        <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.05)] border border-gray-100 relative z-10">

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Department Sign In</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaUser className="text-sm" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#234E70] focus:border-transparent focus:bg-white transition-all duration-200"
                  placeholder="department@nagthane.edu.in"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="mb-1.5">
                <label className="block text-sm font-semibold text-gray-700">Password</label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaLock className="text-sm" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#234E70] focus:border-transparent focus:bg-white transition-all duration-200"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-[#234E70] hover:bg-[#1a3b55] text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${isLoading ? 'opacity-80 cursor-wait' : ''}`}
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <>
                  Sign In <FaArrowRight className="text-sm" />
                </>
              )}
            </button>
          </form>

        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Nagthane College. All rights reserved.
          <div className="mt-2">
            <Link href="/" className="text-gray-500 hover:text-[#234E70] hover:underline">Back to Website</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

