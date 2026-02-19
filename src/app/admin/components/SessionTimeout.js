"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function SessionTimeout() {
    const router = useRouter();
    const [showModal, setShowModal] = useState(false);
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

    // Constants
    const IDLE_TIMEOUT = 30 * 60 * 1000; // 30 minutes in ms
    const WARNING_DURATION = 5 * 60 * 1000; // 5 minutes in ms

    const idleTimerRef = useRef(null);
    const warningTimerRef = useRef(null);
    const countdownIntervalRef = useRef(null);

    const logoutUser = useCallback(async () => {
        try {
            await fetch("/api/logout", { method: "POST" });
            router.replace("/admin/login");
        } catch (error) {
            console.error("Logout failed", error);
            router.replace("/admin/login");
        }
    }, [router]);

    const startWarning = useCallback(() => {
        setShowModal(true);
        setTimeLeft(300); // Reset countdown to 5 mins

        // Start countdown for the UI
        countdownIntervalRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(countdownIntervalRef.current);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        // Set hard timeout to logout after 5 minutes if no action
        warningTimerRef.current = setTimeout(() => {
            logoutUser();
        }, WARNING_DURATION);

    }, [logoutUser, WARNING_DURATION]);

    const resetTimer = useCallback(() => {
        if (showModal) return; // Don't reset if modal is already showing

        if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
        if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);

        idleTimerRef.current = setTimeout(startWarning, IDLE_TIMEOUT);
    }, [showModal, startWarning, IDLE_TIMEOUT]);

    // Extend session action
    const extendSession = async () => {
        // Call an API to refresh cookie specifically if we had a refresh endpoint,
        // or just hitting any auth-protected endpoint might slide it if middleware/backend supports it.
        // For now, we just reset the client-side timer. The server cookie is 40 mins, so if we are at min 30, and we continue,
        // we should ideally hit the server to reset the cookie timer back to 0 (another 40 mins).
        // Let's call /api/admin/me to verify session and effectively keep it alive if the server updated cookies on activity.
        // Since our simple auth.js doesn't auto-slide efficiently, we might need to rely on the fact that the cookie is still valid.

        // Ideally user hits "Still Login", we just hide modal.
        // But to be safe, we should hit the backend.
        try {
            await fetch("/api/admin/me");
        } catch (e) {
            console.error("Session refresh check failed", e);
        }

        setShowModal(false);
        if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
        resetTimer();
    };

    useEffect(() => {
        // Events to track activity
        const events = ["mousedown", "mousemove", "keydown", "scroll", "touchstart"];

        const handleActivity = () => {
            resetTimer();
        };

        // Attach listeners
        events.forEach((event) => {
            window.addEventListener(event, handleActivity);
        });

        // Initialize timer
        resetTimer();

        // Cleanup
        return () => {
            events.forEach((event) => {
                window.removeEventListener(event, handleActivity);
            });
            if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
            if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
            if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
        };
    }, [resetTimer]);

    if (!showModal) return null;

    // Format time mm:ss
    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden text-center p-6 animate-in zoom-in-95 duration-200 border-t-4 border-yellow-500">

                <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2">Session Timeout</h3>
                <p className="text-gray-500 mb-6 text-sm">
                    Your session will expire in <span className="font-bold text-red-600 text-lg">{formatTime(timeLeft)}</span> due to inactivity. Do you want to stay logged in?
                </p>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={extendSession}
                        className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-lg shadow-blue-500/30"
                    >
                        Stay Logged In
                    </button>

                    <button
                        onClick={logoutUser}
                        className="w-full py-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}
