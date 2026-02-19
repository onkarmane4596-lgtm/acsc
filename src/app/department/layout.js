"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

export default function DepartmentLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // Don't show sidebar/topbar on login page
  const isLoginPage = pathname === "/department/login";

  useEffect(() => {
    // Client-side route protection
    const session = localStorage.getItem("department");
    const isPublicView = pathname.startsWith("/department/view");

    if (!session && !isLoginPage && !isPublicView) {
      router.push("/department/login");
    }
  }, [pathname, router, isLoginPage]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  // Public Department View (Bypass Admin Layout)
  if (pathname.startsWith("/department/view")) {
    return <>{children}</>;
  }

  return (
    <div className="bg-gray-50">
      {/* Sidebar is fixed, so we need margin-left */}
      <Sidebar />

      <div className="ml-64 flex flex-col h-screen">
        {/* Topbar stays at top */}
        <Topbar />

        {/* Main Content Area - Scrollable */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          <div className="min-h-full">
            {children}
          </div>
        </main>

        {/* Footer - Fixed at bottom of layout */}
        <Footer />
      </div>
    </div>
  );
}
