"use client";

import { searchIndex } from "@/data/searchIndex";
import Fuse from "fuse.js";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// ✅ Create Fuse once at module level (not inside component)
const fuse = new Fuse(searchIndex, {
  keys: ["title"],
  threshold: 0.3,
  includeScore: true,
  minMatchCharLength: 1,
});

export default function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const router = useRouter();

  // Handle keyboard shortcut (CTRL+K or CMD+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setQuery("");
        setSelectedIndex(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Perform search when query changes  ✅ no missing dependencies now
  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const searchResults = fuse.search(query);
    setResults(searchResults.map((result) => result.item));
    setSelectedIndex(0);
  }, [query]);

  // Handle keyboard navigation in results
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < results.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === "Enter" && results.length > 0) {
        e.preventDefault();
        const selectedResult = results[selectedIndex];
        if (selectedResult) {
          router.push(selectedResult.url);
          setIsOpen(false);
          setQuery("");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex, router]);

  // Scroll selected result into view
  useEffect(() => {
    if (resultsRef.current && selectedIndex >= 0) {
      const selectedElement = resultsRef.current.children[selectedIndex];
      if (selectedElement) {
        selectedElement.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      }
    }
  }, [selectedIndex]);

  const handleClose = () => {
    setIsOpen(false);
    setQuery("");
    setResults([]);
    setSelectedIndex(0);
  };

  const handleResultClick = (url) => {
    router.push(url);
    handleClose();
  };

  return (
    <>
      {/* Floating Search Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-28 right-6 z-40 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] text-white rounded-full shadow-[0_8px_30px_rgba(0,151,178,0.4)] hover:shadow-[0_12px_40px_rgba(0,151,178,0.6)] hover:from-[#FFAE50] hover:via-[#FFC870] hover:to-[#B6862C] transition-all duration-500 flex items-center justify-center backdrop-blur-sm border-2 border-white/20 group"
        aria-label="Open Search"
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 transition-transform group-hover:scale-110"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 pb-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-scaleIn max-h-[80vh] flex flex-col">
            {/* Search Header */}
            <div className="bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] p-4 border-b border-[#FFAE50]/30">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pages, sections, and content..."
                  className="flex-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-4 py-2.5 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#FFAE50] focus:border-transparent text-sm"
                />
                <button
                  onClick={handleClose}
                  className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {query.trim() === "" ? (
                <div className="p-8 text-center text-gray-500">
                  Start typing to search…
                </div>
              ) : results.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  No results found
                </div>
              ) : (
                <div ref={resultsRef} className="divide-y divide-gray-100">
                  {results.map((result, index) => (
                    <button
                      key={`${result.url}-${index}`}
                      onClick={() => handleResultClick(result.url)}
                      className={`w-full px-4 py-3 text-left hover:bg-gradient-to-r hover:from-[#234E70]/5 hover:to-[#0097B2]/5 transition-all duration-200 ${
                        index === selectedIndex
                          ? "bg-gradient-to-r from-[#234E70]/10 to-[#0097B2]/10 border-l-4 border-[#FFAE50]"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-medium truncate ${
                              index === selectedIndex
                                ? "text-[#234E70]"
                                : "text-gray-900"
                            }`}
                          >
                            {result.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5 truncate">
                            {result.url}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {results.length > 0 && (
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 text-center text-xs text-gray-500">
                {results.length} result{results.length !== 1 ? "s" : ""} found • Use ↑↓ to navigate • Enter to select
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
