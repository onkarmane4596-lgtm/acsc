"use client";

import { useEffect } from "react";

export default function LogoutPage() {
    useEffect(() => {
        const performLogout = async () => {
            try {
                await fetch("/api/logout", { method: "POST" });
                // Hard reload or window location change to clear any client state
                window.location.href = "/admin/login";
            } catch (error) {
                console.error("Logout failed", error);
                window.location.href = "/admin/login";
            }
        };
        performLogout();
    }, []);

    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-100">
            <div className="text-center">
                <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                </div>
                <p className="text-gray-600">Signing out...</p>
            </div>
        </div>
    );
}
