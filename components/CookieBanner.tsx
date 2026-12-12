"use client";

import { useState, useSyncExternalStore } from "react";
import { Cookie, ShieldCheck, X } from "lucide-react";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("gt-cookie-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("gt-cookie-consent-change", callback);
  };
}

function getConsentSnapshot(): string | null {
  return localStorage.getItem("gt_cookie_consent");
}

function getServerConsentSnapshot(): string | null {
  return "pending";
}

export default function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [dismissed, setDismissed] = useState(false);

  if (consent !== null || dismissed) {
    return null;
  }

  const handleChoice = (choice: "accepted" | "rejected") => {
    localStorage.setItem("gt_cookie_consent", choice);
    window.dispatchEvent(new Event("gt-cookie-consent-change"));
    setDismissed(true);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:bottom-6 z-50 sm:max-w-md bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200/90 p-4 sm:p-5 rounded-2xl shadow-[0_12px_40px_rgb(15,23,42,0.12)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-blue-600 text-xs font-mono uppercase tracking-wider font-bold">
          <Cookie className="h-4 w-4 shrink-0" />
          <span>Cookie & Privacy Notice</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close cookie notice"
          className="text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed mt-2">
        We use essential cookies and analytics tools to improve your browsing
        experience and measure site performance. You can choose to accept or
        decline optional tracking cookies.
      </p>

      <div className="flex items-center gap-2.5 mt-4">
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer shadow-xs"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Accept All</span>
        </button>
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          className="flex-1 py-2.5 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
