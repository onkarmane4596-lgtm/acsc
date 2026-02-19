"use client";

import { usePathname } from "next/navigation";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { LoadingProvider } from "@/context/LoadingContext";
import SessionTimeout from "./components/SessionTimeout";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return (
      <div className="h-screen bg-gray-100">
        {children}
      </div>
    );
  }

  return (
    <LoadingProvider>
      <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
        {/* Sidebar is fixed in its own component, but we need to reserve space or handle it here if it's not "fixed" via CSS but flex. 
            However, we made Sidebar fixed. So we need a margin on the content. */}
        <Sidebar />

        <div className="flex-1 flex flex-col h-full ml-64 transition-all duration-300">
          {/* Topbar sticky/fixed at top */}
          <div className="flex-none z-20 shadow-sm">
            <Topbar />
          </div>

          {/* Main Content Scrollable */}
          <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
            {children}
          </main>

          {/* Footer Fixed/Sticky at bottom of view */}
          <div className="flex-none z-20">
            <Footer />
          </div>

          <SessionTimeout />
        </div>
      </div>
    </LoadingProvider>
  );
}
