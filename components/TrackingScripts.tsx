"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("gt-cookie-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("gt-cookie-consent-change", callback);
  };
}

function getConsentSnapshot(): boolean {
  return localStorage.getItem("gt_cookie_consent") === "accepted";
}

function getServerConsentSnapshot(): boolean {
  return false;
}

export default function TrackingScripts() {
  const hasConsented = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );

  // ভিজিটর Accept All না চাপা পর্যন্ত Google Analytics বা Clarity লোড হবে না
  if (!hasConsented) {
    return null;
  }

  return (
    <>
      {/* 📊 Google Analytics 4 (Computer Solutions) */}
      <GoogleAnalytics gaId="G-MF5LLST89L" />

      {/* 🎥 Microsoft Clarity Tracking (Computer Solutions) */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "ynoi5vrczz");
        `}
      </Script>
    </>
  );
}
