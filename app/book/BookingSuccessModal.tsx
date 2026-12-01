"use client";

import Link from "next/link";
import { CheckCircle2, Calendar, Clock, Home } from "lucide-react";

interface BookingSuccessModalProps {
  isOpen: boolean;
  serviceName: string;
  assignedDay: string;
  assignedSlot: string;
  whatsappUrl?: string;
  isWaBlocked?: boolean;
  theme?: {
    text: string;
    bgGlow: string;
    border: string;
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

export default function BookingSuccessModal({
  isOpen,
  serviceName,
  assignedDay,
  assignedSlot,
  whatsappUrl,
  isWaBlocked,
}: BookingSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center">
        {/* Minimal Success Icon */}
        <div className="w-14 h-14 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 rounded-2xl mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Request Confirmed
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            {isWaBlocked
              ? "Your request is registered. Tap below to open WhatsApp and send your booking summary."
              : "Your service request has been received by Grow Tech Madhyamgram. Our team will reach out shortly."}
          </p>
        </div>

        {/* Minimal Summary Card */}
        <div className="bg-slate-50/80 border border-slate-200/60 rounded-2xl p-4 text-left space-y-2.5 text-xs text-slate-600">
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400 shrink-0">Service</span>
            <span className="font-semibold text-slate-900 text-right truncate">
              {serviceName}
            </span>
          </div>
          <div className="h-px bg-slate-200/50" />
          <div className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> Booking Date
            </span>
            <span className="font-medium text-slate-800">{assignedDay}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> Est. Delivery
            </span>
            <span className="font-medium text-slate-800">{assignedSlot}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 pt-1">
          {isWaBlocked && whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-linear-to-r from-[#25D366] to-[#1ebe5d] hover:from-[#20bd5a] hover:to-[#18a850] text-white font-semibold rounded-xl text-xs transition duration-200 shadow-lg shadow-[#25D366]/25 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" /> Continue on WhatsApp
            </a>
          )}

          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs transition duration-200 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
