"use client";

import { useEffect, useState } from "react";
import { FaWheelchair } from "react-icons/fa";

// Default settings reused in state + init effect
const defaultSettings = {
  fontSize: 100, // percentage
  grayscale: false,
  highContrast: false,
  negativeContrast: false,
  lightBackground: false,
  linksUnderline: false,
  readableFont: false,
};

export default function Accessibility() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);

  // Apply settings to the document
  const applySettings = (newSettings) => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    const body = document.body;

    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(() => {
      // Font size
      if (newSettings.fontSize !== undefined) {
        root.style.setProperty(
          "font-size",
          `${newSettings.fontSize}%`,
          "important"
        );
      }

      // Grayscale
      body.classList.toggle("grayscale-mode", newSettings.grayscale);

      // High Contrast
      body.classList.toggle("high-contrast-mode", newSettings.highContrast);

      // Negative Contrast
      body.classList.toggle(
        "negative-contrast-mode",
        newSettings.negativeContrast
      );

      // Light Background
      body.classList.toggle(
        "light-background-mode",
        newSettings.lightBackground
      );

      // Underline Links
      body.classList.toggle(
        "links-underline-mode",
        newSettings.linksUnderline
      );

      // Readable Font
      body.classList.toggle("readable-font-mode", newSettings.readableFont);
    });
  };

  // Load settings from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    const saved = localStorage.getItem("accessibilitySettings");
    if (saved) {
      const parsed = JSON.parse(saved);
      setSettings(parsed);
      setTimeout(() => applySettings(parsed), 100);
    } else {
      // Use defaultSettings here instead of `settings`
      setTimeout(() => applySettings(defaultSettings), 100);
    }
  }, []);

  // Apply on change
  useEffect(() => {
    const t = setTimeout(() => applySettings(settings), 50);
    return () => clearTimeout(t);
  }, [settings]);

  // Save + apply
  const saveSettings = (newSettings) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("accessibilitySettings", JSON.stringify(newSettings));
    }
    setSettings(newSettings);
    applySettings(newSettings);
  };

  // Update individual
  const updateSetting = (key, value) => {
    saveSettings({ ...settings, [key]: value });
  };

  // Reset
  const resetSettings = () => {
    saveSettings(defaultSettings);
  };

  // Text controls
  const increaseText = () =>
    updateSetting("fontSize", Math.min(settings.fontSize + 10, 200));
  const decreaseText = () =>
    updateSetting("fontSize", Math.max(settings.fontSize - 10, 75));

  return (
    <>
      {/* Compact Floating Button - Right Side */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="accessibility-tool-button fixed right-0 top-[140px] sm:top-[160px] md:top-[180px] z-50 bg-gradient-to-br from-[#234E70] via-[#0097B2] to-[#234E70] text-white p-2.5 sm:p-3 rounded-l-2xl shadow-[0_4px_15px_rgba(0,151,178,0.4)] hover:shadow-[0_6px_20px_rgba(0,151,178,0.6)] hover:from-[#FFAE50] hover:via-[#FFC870] hover:to-[#B6862C] transition-all duration-300 group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 backdrop-blur-sm border-2 border-white/20"
        aria-label="Open Accessibility Options"
        aria-expanded={isOpen}
      >
        <FaWheelchair
          className={`w-6 h-6 sm:w-7 sm:h-7 transition-all duration-300 ${
            isOpen ? "scale-110" : "scale-100"
          } group-hover:scale-110`}
        />
      </button>

      {/* Compact Panel - Right Side */}
      {isOpen && (
        <div
          className="accessibility-tool-panel fixed top-[140px] sm:top-[160px] md:top-[180px] right-12 sm:right-14 z-50 bg-gradient-to-br from-white via-gray-50/50 to-white rounded-l-2xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] border-2 border-[#0097B2]/30 w-[calc(100%-5rem)] sm:w-80 max-h-[80vh] overflow-hidden flex flex-col backdrop-blur-xl animate-in slide-in-from-right-2 duration-300"
          role="dialog"
        >
          {/* Compact Header */}
          <div className="bg-gradient-to-r from-[#234E70] via-[#0097B2] to-[#234E70] text-white p-3 sm:p-4 flex items-center justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
            <div className="flex items-center space-x-2 sm:space-x-3 relative z-10">
              <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <FaWheelchair className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight">
                  Accessibility
                </h2>
                <p className="text-xs text-white/80 font-medium">
                  Customize experience
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="relative z-10 p-1.5 hover:bg-white/20 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Close panel"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Compact Content */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gradient-to-b from-transparent to-gray-50/30">
            {/* Compact Text Size Section */}
            <div className="bg-gradient-to-br from-blue-50/80 to-cyan-50/80 rounded-xl p-3 border border-blue-100/50 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <label className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-gray-800">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#0097B2]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                  <span>Text Size</span>
                </label>
                <span className="px-2 py-0.5 sm:px-3 sm:py-1 bg-[#0097B2] text-white text-xs font-bold rounded-full shadow-sm">
                  {settings.fontSize}%
                </span>
              </div>

              <div className="flex gap-2 sm:gap-3 mb-3">
                <button
                  onClick={decreaseText}
                  className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-lg p-2 sm:p-2.5 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 border border-gray-200 flex items-center justify-center group"
                  aria-label="Decrease text size"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M20 12H4"
                    />
                  </svg>
                </button>
                <button
                  onClick={increaseText}
                  className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-lg p-2 sm:p-2.5 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 border border-gray-200 flex items-center justify-center group"
                  aria-label="Increase text size"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </div>

              <input
                type="range"
                min="75"
                max="200"
                value={settings.fontSize}
                onChange={(e) =>
                  updateSetting("fontSize", parseInt(e.target.value, 10))
                }
                className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#234E70] to-[#0097B2] rounded-lg appearance-none cursor-pointer accent-[#0097B2] slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1.5 sm:mt-2 font-medium">
                <span>75%</span>
                <span>200%</span>
              </div>
            </div>

            <div className="border-t border-gray-200/60"></div>

            {/* Compact Toggle Items */}
            <div className="space-y-2 sm:space-y-3">
              <ToggleItem
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                    />
                  </svg>
                }
                label="Grayscale"
                description="Convert colors to grayscale"
                isOn={settings.grayscale}
                onClick={() =>
                  updateSetting("grayscale", !settings.grayscale)
                }
              />

              <ToggleItem
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                }
                label="High Contrast"
                description="Black background, white text"
                isOn={settings.highContrast}
                onClick={() => {
                  const value = !settings.highContrast;
                  saveSettings({
                    ...settings,
                    highContrast: value,
                    negativeContrast: value ? false : settings.negativeContrast,
                    lightBackground: value ? false : settings.lightBackground,
                  });
                }}
              />

              <ToggleItem
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                }
                label="Negative Contrast"
                description="Inverted color scheme"
                isOn={settings.negativeContrast}
                onClick={() => {
                  const value = !settings.negativeContrast;
                  saveSettings({
                    ...settings,
                    negativeContrast: value,
                    highContrast: value ? false : settings.highContrast,
                    lightBackground: value ? false : settings.lightBackground,
                  });
                }}
              />

              <ToggleItem
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                }
                label="Light Background"
                description="White background mode"
                isOn={settings.lightBackground}
                onClick={() => {
                  const value = !settings.lightBackground;
                  saveSettings({
                    ...settings,
                    lightBackground: value,
                    highContrast: value ? false : settings.highContrast,
                    negativeContrast: value ? false : settings.negativeContrast,
                  });
                }}
              />

              <ToggleItem
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    />
                  </svg>
                }
                label="Links Underline"
                description="Always underline links"
                isOn={settings.linksUnderline}
                onClick={() =>
                  updateSetting("linksUnderline", !settings.linksUnderline)
                }
              />

              <ToggleItem
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                }
                label="Readable Font"
                description="Use Arial font family"
                isOn={settings.readableFont}
                onClick={() =>
                  updateSetting("readableFont", !settings.readableFont)
                }
              />
            </div>

            <div className="border-t border-gray-200/60"></div>

            {/* Compact Reset Button */}
            <button
              onClick={resetSettings}
              className="w-full bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 font-semibold rounded-lg sm:rounded-xl p-2.5 sm:p-3 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 border border-gray-300/50 flex items-center justify-center space-x-2 group text-xs sm:text-sm"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-180 transition-transform duration-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>Reset All Settings</span>
            </button>
          </div>

          {/* Compact Footer */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 text-center p-2 sm:p-3 text-xs text-gray-600 border-t border-gray-200/60 flex items-center justify-center space-x-1.5 sm:space-x-2">
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0097B2]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span className="font-medium text-xs">Saved automatically</span>
          </div>
        </div>
      )}

      {/* Enhanced Global CSS */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .accessibility-tool-button { 
          z-index: 9999 !important; 
        }
        .accessibility-tool-panel { 
          z-index: 9998 !important; 
        }

        /* Custom Range Slider */
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #234E70, #0097B2);
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0, 151, 178, 0.4);
          transition: all 0.2s ease;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(0, 151, 178, 0.6);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #234E70, #0097B2);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(0, 151, 178, 0.4);
          transition: all 0.2s ease;
        }
        .slider::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(0, 151, 178, 0.6);
        }

        /* Shimmer Animation */
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        /* Slide In Animation */
        @keyframes slide-in-from-right {
          from {
            opacity: 0;
            transform: translateX(10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-in {
          animation: slide-in-from-right 0.3s ease-out;
        }

        /* Grayscale Mode */
        body.grayscale-mode { 
          filter: grayscale(100%) !important; 
        }
        body.grayscale-mode .accessibility-tool-button,
        body.grayscale-mode .accessibility-tool-panel { 
          filter: none !important; 
        }

        /* High Contrast Mode */
        body.high-contrast-mode { 
          background: #000000 !important;
          color: #FFFFFF !important; 
        }
        body.high-contrast-mode * { 
          background: #000000 !important;
          color: #FFFFFF !important;
          border-color: #FFFFFF !important; 
        }
        body.high-contrast-mode .accessibility-tool-button {
          background: linear-gradient(to bottom right, #234E70, #0097B2) !important;
          border-color: #FFFFFF !important;
        }
        body.high-contrast-mode .accessibility-tool-panel {
          background: #FFFFFF !important;
          color: #000000 !important;
          border-color: #000000 !important;
        }
        body.high-contrast-mode .accessibility-tool-panel * {
          color: #000000 !important;
        }
        body.high-contrast-mode .accessibility-tool-panel .bg-gradient-to-r {
          background: linear-gradient(to right, #234E70, #0097B2) !important;
        }
        body.high-contrast-mode .accessibility-tool-panel .bg-gradient-to-r * {
          color: #FFFFFF !important;
        }

        /* Negative Contrast Mode */
        body.negative-contrast-mode { 
          filter: invert(1) hue-rotate(180deg) !important; 
        }
        body.negative-contrast-mode img,
        body.negative-contrast-mode video,
        body.negative-contrast-mode iframe,
        body.negative-contrast-mode svg:not(.accessibility-tool-button svg):not(.accessibility-tool-panel svg),
        body.negative-contrast-mode canvas {
          filter: invert(1) hue-rotate(180deg) !important;
        }
        body.negative-contrast-mode .accessibility-tool-button {
          filter: invert(1) hue-rotate(180deg) !important;
          border: 3px solid #FFAE50 !important;
          box-shadow: 0 0 15px rgba(255, 174, 80, 0.8) !important;
        }
        body.negative-contrast-mode .accessibility-tool-panel {
          filter: invert(1) hue-rotate(180deg) !important;
          border: 3px solid #0097B2 !important;
          box-shadow: 0 0 20px rgba(0, 151, 178, 0.8) !important;
        }

        /* Light Background Mode */
        body.light-background-mode { 
          background: #FFFFFF !important;
          color: #000000 !important; 
        }
        body.light-background-mode * { 
          background: #FFFFFF !important;
          color: #000000 !important; 
        }
        body.light-background-mode .accessibility-tool-button {
          background: linear-gradient(to bottom right, #234E70, #0097B2) !important;
        }
        body.light-background-mode .accessibility-tool-panel {
          background: #FFFFFF !important;
          border-color: #0097B2 !important;
        }

        /* Links Underline Mode */
        body.links-underline-mode a { 
          text-decoration: underline !important;
          text-decoration-thickness: 2px !important;
          text-underline-offset: 3px !important;
        }

        /* Readable Font Mode */
        body.readable-font-mode { 
          font-family: Arial, Helvetica, sans-serif !important; 
        }
        body.readable-font-mode *:not(.accessibility-tool-button):not(.accessibility-tool-panel):not(.accessibility-tool-button *):not(.accessibility-tool-panel *) { 
          font-family: Arial, Helvetica, sans-serif !important; 
        }

        /* Custom Scrollbar for Panel */
        .accessibility-tool-panel::-webkit-scrollbar {
          width: 8px;
        }
        .accessibility-tool-panel::-webkit-scrollbar-track {
          background: rgba(0, 151, 178, 0.1);
          border-radius: 10px;
        }
        .accessibility-tool-panel::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #234E70, #0097B2);
          border-radius: 10px;
        }
        .accessibility-tool-panel::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #0097B2, #FFAE50);
        }
      `,
        }}
      />
    </>
  );
}

/* Enhanced Toggle Component */
function ToggleItem({ icon, label, description, isOn, onClick }) {
  return (
    <div
      className="group bg-gradient-to-br from-white to-gray-50/50 rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-gray-200/60 hover:border-[#0097B2]/40 hover:shadow-md transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 sm:space-x-3 flex-1">
          <div
            className={`p-1.5 sm:p-2 rounded-lg transition-all duration-300 ${
              isOn
                ? "bg-gradient-to-br from-[#0097B2] to-[#234E70] text-white shadow-lg scale-110"
                : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
            }`}
          >
            <div className="w-4 h-4 sm:w-5 sm:h-5">{icon}</div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <span
                className={`text-xs sm:text-sm font-bold transition-colors duration-300 truncate ${
                  isOn ? "text-[#0097B2]" : "text-gray-800"
                }`}
              >
                {label}
              </span>
              {isOn && (
                <span className="px-1.5 py-0.5 bg-[#0097B2]/10 text-[#0097B2] text-xs font-semibold rounded-full whitespace-nowrap">
                  ON
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                {description}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className={`relative inline-flex h-6 w-11 sm:h-7 sm:w-12 items-center rounded-full transition-all duration-300 shadow-sm flex-shrink-0 ${
            isOn
              ? "bg-gradient-to-r from-[#0097B2] to-[#234E70] shadow-[#0097B2]/40"
              : "bg-gray-300 hover:bg-gray-400"
          }`}
          aria-label={`Toggle ${label}`}
        >
          <span
            className={`inline-block h-4 w-4 sm:h-5 sm:w-5 transform rounded-full bg-white shadow-md transition-all duration-300 ${
              isOn ? "translate-x-5 sm:translate-x-6" : "translate-x-1"
            }`}
          />
          {isOn && (
            <svg
              className="absolute left-1 sm:left-1.5 w-3 h-3 sm:w-3.5 sm:h-3.5 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
