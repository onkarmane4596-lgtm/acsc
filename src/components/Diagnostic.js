"use client";
import { useState, useEffect } from "react";

export default function Diagnostic() {
    const [results, setResults] = useState([]);
    const [visible, setVisible] = useState(true);
    const [env, setEnv] = useState({});

    useEffect(() => {
        setEnv({
            origin: window.location.origin,
            protocol: window.location.protocol,
            hostname: window.location.hostname,
            online: navigator.onLine,
            userAgent: navigator.userAgent.substring(0, 50) + "..."
        });

        async function runTests() {
            const apis = [
                "/api/ping",
                "/api/slider",
                "/api/downloads",
                "/api/newspapers",
                "/api/notices?type=Upcoming Event"
            ];

            const newResults = [];
            for (const api of apis) {
                try {
                    const start = Date.now();
                    const res = await fetch(api, { cache: "no-store", mode: 'same-origin' });
                    const end = Date.now();
                    let info = "";
                    if (res.ok) {
                        const data = await res.json();
                        info = `JSON OK (${Array.isArray(data.data) ? data.data.length : "object"} items)`;
                    } else {
                        const text = await res.text();
                        info = `Error ${res.status}: ${text.substring(0, 30)}`;
                    }
                    newResults.push({ api, status: res.status, time: end - start, info });
                } catch (err) {
                    console.error(`Diagnostic failed for ${api}:`, err);
                    newResults.push({ api, error: err.name + ": " + err.message });
                }
            }
            setResults(newResults);
        }
        runTests();
    }, []);

    if (!visible) return null;

    return (
        <div className="fixed bottom-4 right-4 bg-gray-900 text-green-400 p-4 z-[9999] rounded-lg shadow-2xl font-mono text-[10px] w-96 border-2 border-green-500 opacity-95 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-2 border-b border-green-800 pb-1">
                <span className="font-bold">API DIAGNOSTICS</span>
                <button onClick={() => setVisible(false)} className="text-white hover:text-red-500 font-bold">X</button>
            </div>

            <div className="mb-3 text-[9px] text-yellow-400 opacity-80 grid grid-cols-2 gap-1 border-b border-gray-800 pb-2">
                <div>Origin: {env.origin}</div>
                <div>Online: {env.online ? "YES" : "NO"}</div>
                <div>Host: {env.hostname}</div>
                <div>Proto: {env.protocol}</div>
            </div>

            <div className="space-y-1">
                {results.length === 0 && <div className="animate-pulse">Running tests...</div>}
                {results.map((r, i) => (
                    <div key={i} className="flex flex-col border-b border-gray-800 py-1">
                        <div className="flex justify-between">
                            <span className="text-blue-400 truncate w-40">{r.api}</span>
                            {r.error ? (
                                <span className="text-red-500 font-bold">FAIL: {r.error}</span>
                            ) : (
                                <span className="text-green-400 font-bold">OK ({r.status}) in {r.time}ms</span>
                            )}
                        </div>
                        {!r.error && <div className="text-gray-400 italic mt-0.5">{r.info}</div>}
                    </div>
                ))}
            </div>
            <div className="mt-2 text-[8px] text-gray-500">
                If all FAIL, check if your browser has ad-blockers or if you are using HTTPS on an HTTP dev server.
            </div>
        </div>
    );
}
