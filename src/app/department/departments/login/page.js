"use client";

import { useState } from "react";
import Link from "next/link";

export default function DepartmentLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/department/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`Welcome, ${data.user.faculty_name}!`);
        window.location.href = "/department/dashboard";
      } else {
        setError(data.error || "Invalid email or password.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-[var(--deep-blue)] to-[var(--primary-color)] p-6 text-white">
            <h1 className="text-2xl font-bold">Department Login</h1>
            <p className="text-white/90 text-sm mt-1">
              Sign in to access the department portal
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}

            <div>
              <label className="font-semibold text-sm mb-2 block text-gray-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full rounded-xl border border-gray-200 p-3 bg-gray-50 focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="font-semibold text-sm mb-2 block text-gray-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-gray-200 p-3 bg-gray-50 focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[var(--deep-blue)] to-[var(--primary-color)] text-white font-semibold shadow-lg hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed transition-opacity"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          {/* Footer */}
          <div className="px-6 pb-6 text-center">
            <p className="text-gray-500 text-sm">
              Don&apos;t have an account?{" "}
              <Link
                href="/department/register"
                className="text-[var(--primary-color)] font-semibold hover:underline"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>

        {/* Back to home */}
        <p className="text-center mt-4">
          <Link href="/" className="text-gray-500 text-sm hover:text-gray-700">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
