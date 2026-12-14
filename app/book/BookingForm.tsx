"use client";

import { useState } from "react";
import {
  User,
  Phone,
  MapPin,
  MessageSquare,
  ArrowRight,
  Loader2,
  ExternalLink,
  LocateFixed,
  Mail,
} from "lucide-react";

interface BookingFormProps {
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  phoneError?: string | null;
  location: string;
  setLocation: (v: string) => void;
  onDetectLocation: () => void;
  detectingLocation: boolean;
  locationError: string | null;
  hasGpsCoords: boolean;
  mapsLink?: string | null;
  message: string;
  setMessage: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onEmailSubmit?: () => void;
  submittingMode: "whatsapp" | "email" | null;
  theme: {
    text: string;
    button: string;
    focusColor: string;
  };
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.588 4.458 1.706 6.4L3.1 28.9l6.678-1.752a12.74 12.74 0 0 0 6.226 1.616h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.404h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.962 1.04 1.058-3.862-.252-.402a10.594 10.594 0 0 1-1.628-5.664c0-5.864 4.772-10.636 10.64-10.636 2.842 0 5.512 1.108 7.52 3.118a10.568 10.568 0 0 1 3.114 7.522c0 5.866-4.774 10.596-10.634 10.596zm5.836-7.968c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.826 1.04-1.012 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.494.14-.652.144-.144.32-.374.48-.56.16-.186.212-.32.32-.534.106-.212.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.212 0-.56.08-.852.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.212 2.256 3.444 5.464 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.892-.774 2.158-1.52.266-.748.266-1.388.186-1.52-.08-.134-.292-.214-.612-.374z" />
    </svg>
  );
}

export default function BookingForm({
  name,
  setName,
  phone,
  setPhone,
  phoneError,
  location,
  setLocation,
  onDetectLocation,
  detectingLocation,
  locationError,
  hasGpsCoords,
  mapsLink,
  message,
  setMessage,
  onSubmit,
  onEmailSubmit,
  submittingMode,
  theme,
}: BookingFormProps) {
  const [agreed, setAgreed] = useState(false);
  const [termsError, setTermsError] = useState(false);

  const isBusy = submittingMode !== null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    onSubmit(e);
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (form && !form.reportValidity()) {
      return;
    }
    if (!agreed) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    if (onEmailSubmit) {
      onEmailSubmit();
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      <div className="space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Client Information
          </span>
          <span className="text-[11px] text-slate-400">* Required fields</span>
        </div>

        {/* Name and Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-slate-700 font-semibold flex items-center gap-1.5">
              <User className={`w-3.5 h-3.5 ${theme.text}`} /> Full Name *
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-slate-50/70 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-700 font-semibold flex items-center gap-1.5">
              <Phone className={`w-3.5 h-3.5 ${theme.text}`} /> WhatsApp / Phone
              *
            </label>
            <input
              type="tel"
              placeholder="Enter 10-digit mobile number"
              value={phone}
              onChange={(e) => {
                const onlyNums = e.target.value.replace(/\D/g, "").slice(0, 10);
                setPhone(onlyNums);
              }}
              minLength={10}
              maxLength={10}
              required
              className={`w-full bg-slate-50/70 border rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:ring-4 ${
                phoneError
                  ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                  : "border-slate-200/90 focus:border-slate-400 focus:ring-slate-900/5"
              }`}
            />
            {phoneError && (
              <p className="text-[11px] text-rose-600 font-medium">
                {phoneError}
              </p>
            )}
          </div>
        </div>

        {/* Optional Location Input + Live GPS Detect Button */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs text-slate-700 font-semibold flex items-center gap-1.5">
              <MapPin className={`w-3.5 h-3.5 ${theme.text}`} /> Area / Pickup
              Address{" "}
              <span className="text-slate-400 font-normal">(Optional)</span>
            </label>

            <button
              type="button"
              onClick={onDetectLocation}
              disabled={detectingLocation}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200/80 border border-slate-200/90 px-2.5 py-1 rounded-lg transition-all cursor-pointer disabled:opacity-60 active:scale-[0.98]"
            >
              {detectingLocation ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin text-slate-600" />
                  <span>Detecting...</span>
                </>
              ) : (
                <>
                  <LocateFixed className={`w-3 h-3 ${theme.text}`} />
                  <span>Detect Current Location</span>
                </>
              )}
            </button>
          </div>

          <input
            type="text"
            placeholder="Street, Landmark, or Locality (e.g., Katakhal, Madhyamgram)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-slate-50/70 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5"
          />

          {locationError && (
            <p className="text-[11px] text-rose-600 font-medium">
              {locationError}
            </p>
          )}

          {mapsLink && (
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
              <span className="font-mono text-[10px]">
                {hasGpsCoords
                  ? "✓ Live GPS Pin Attached"
                  : "Address Preview Available"}
              </span>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-cyan-600 hover:underline inline-flex items-center gap-1"
              >
                Verify on Google Maps <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          )}
        </div>

        {/* Additional Note */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-700 font-semibold flex items-center gap-1.5">
            <MessageSquare className={`w-3.5 h-3.5 ${theme.text}`} /> Additional
            Note <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <textarea
            rows={3}
            placeholder="Mention device model, specific issue, or document requirements..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-slate-50/70 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all resize-none focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5"
          />
        </div>

        {/* ✅ Terms & Conditions + Privacy Policy Checkbox */}
        <div
          className={`p-3.5 rounded-xl border transition-colors ${
            termsError
              ? "bg-rose-50/70 border-rose-300"
              : "bg-slate-50/70 border-slate-200/80"
          }`}
        >
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (e.target.checked) setTermsError(false);
              }}
              required
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500 cursor-pointer shrink-0 accent-slate-900"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              I agree to the{" "}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-semibold ${theme.text} hover:underline underline-offset-2`}
              >
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-semibold ${theme.text} hover:underline underline-offset-2`}
              >
                Privacy Policy
              </a>{" "}
              of Grow Tech Computer Solutions. *
            </span>
          </label>

          {termsError && (
            <p className="text-[11px] text-rose-600 font-medium mt-1.5 pl-6">
              Please tick the box to accept Terms &amp; Conditions and Privacy
              Policy before booking.
            </p>
          )}
        </div>
      </div>

      {/* Dual Submit Buttons: প্রফেশনাল UX (সবসময় ক্লিকেবল, টিক না দিলে ইনলাইন এরর দেখাবে) */}
      <div className="pt-1 space-y-2.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* ১. WhatsApp বাটন */}
          <button
            type="submit"
            disabled={isBusy}
            className="group flex-1 sm:flex-initial sm:min-w-60 flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-linear-to-r from-[#25D366] to-[#1ebe5d] hover:from-[#20bd5a] hover:to-[#18a850] text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-[#25D366]/25 active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submittingMode === "whatsapp" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Opening WhatsApp...</span>
              </>
            ) : (
              <>
                <WhatsAppIcon className="w-4.5 h-4.5 shrink-0" />
                <span>Send on WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </>
            )}
          </button>

          {/* ২. Email বাটন */}
          <button
            type="button"
            onClick={handleEmailClick}
            disabled={isBusy}
            className="group flex-1 sm:flex-initial sm:min-w-52 flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-slate-900/15 active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submittingMode === "email" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400 shrink-0" />
                <span>Sending Email...</span>
              </>
            ) : (
              <>
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Send via Email</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-slate-400">
          Choose WhatsApp for instant chat or Email to send formal booking
          details.
        </p>
      </div>
    </form>
  );
}
