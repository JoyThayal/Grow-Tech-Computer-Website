"use client";

import { motion } from "framer-motion";

interface VisualProps {
  isHovered?: boolean;
}

const CYCLE = 3.6;

export default function SharpPrintsVisual({ isHovered = false }: VisualProps) {
  return (
    <div className="relative w-full h-44 sm:h-48 flex items-center justify-center select-none mt-1">
      {/* হোভার করলে পেছনে সফট সায়ান গ্লো */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.3 : 0,
          scale: isHovered ? 1.15 : 0.85,
        }}
        transition={{ duration: 0.45 }}
        className="absolute w-36 h-36 bg-cyan-400 rounded-full blur-2xl pointer-events-none"
      />

      {/* মূল প্রিন্টার কন্টেইনার */}
      <div className="relative w-52 h-44 flex items-center justify-center">
        {/* ১. উপর থেকে প্রিন্টারের ভেতরে ঢোকা বড় A4 সাদা কাগজ */}
        <div
          className="absolute top-0 inset-x-0 h-14 flex justify-center overflow-hidden z-20 pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
          }}
        >
          <motion.div
            animate={
              isHovered
                ? {
                    y: [-56, -20, 4, 56, 56],
                    opacity: [0, 1, 1, 0, 0],
                  }
                : { y: 4, opacity: 1 }
            }
            transition={
              isHovered
                ? {
                    duration: CYCLE,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.18, 0.36, 0.48, 1],
                  }
                : { duration: 0.3, ease: "easeOut" }
            }
            style={{ willChange: "transform, opacity" }}
            className="w-17 h-24 bg-linear-to-b from-white to-slate-100 border-x border-t border-slate-300 rounded-t-xs shadow-xs"
          />
        </div>

        {/* ২. স্ট্যাটিক রিয়েলিস্টিক ৩ডি প্রিন্টার SVG (z-10) */}
        <svg
          viewBox="0 0 240 160"
          className="relative z-10 w-52 h-36 overflow-visible drop-shadow-md pointer-events-none"
        >
          <defs>
            <linearGradient id="printerTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="printerFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>

          {/* পেছনের ইনপুট ট্রে সাপোর্ট */}
          <path
            d="M 72 48 L 80 8 L 160 8 L 168 48 Z"
            fill="#475569"
            stroke="#334155"
            strokeWidth="1.5"
          />

          {/* প্রিন্টারের উপরের ঢাকনা */}
          <path
            d="M 48 48 L 192 48 L 210 78 L 30 78 Z"
            fill="url(#printerTop)"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <line
            x1="40"
            y1="62"
            x2="200"
            y2="62"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />

          {/* সামনের প্যানেল */}
          <rect
            x="30"
            y="78"
            width="180"
            height="42"
            rx="8"
            fill="url(#printerFront)"
            stroke="#94a3b8"
            strokeWidth="1.5"
          />

          {/* ডানদিকের কন্ট্রোল প্যানেল */}
          <rect x="148" y="53" width="42" height="18" rx="4" fill="#1e293b" />
          <rect x="153" y="57" width="18" height="10" rx="2" fill="#0f172a" />
          <circle
            cx="162"
            cy="62"
            r="2.5"
            fill={isHovered ? "#22d3ee" : "#475569"}
          />
          <circle
            cx="181"
            cy="62"
            r="3"
            fill={isHovered ? "#10b981" : "#64748b"}
          />

          {/* কাগজ বের হওয়ার ডার্ক স্লট */}
          <rect x="62" y="88" width="116" height="12" rx="4" fill="#0f172a" />

          {/* নিচের আউটপুট সাপোর্ট */}
          <path
            d="M 60 120 L 180 120 L 188 130 L 52 130 Z"
            fill="#64748b"
            opacity="0.35"
          />
        </svg>

        {/* প্রিন্টিংয়ের সময় স্লটে সায়ান লেজার গ্লো */}
        <motion.div
          animate={isHovered ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 0 }}
          transition={
            isHovered
              ? {
                  duration: CYCLE,
                  repeat: Infinity,
                  ease: "linear",
                  times: [0, 0.42, 0.5, 0.76, 0.82, 1],
                }
              : { duration: 0.25 }
          }
          className="absolute top-23 z-20 w-24 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee] pointer-events-none"
        />

        {/* ৩. সামনের স্লট থেকে বেরোনো বড় A4 সাইজের রঙিন প্রিন্ট হওয়া কাগজ */}
        <div
          className="absolute top-23.5 inset-x-0 h-32 flex justify-center overflow-hidden z-30 pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 86%, transparent 100%)",
          }}
        >
          <motion.div
            animate={
              isHovered
                ? {
                    y: [-96, -96, -42, 20, 20],
                    opacity: [0, 0, 1, 1, 0],
                  }
                : { y: -28, opacity: 1 }
            }
            transition={
              isHovered
                ? {
                    duration: CYCLE,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.42, 0.52, 0.88, 1],
                  }
                : { duration: 0.3, ease: "easeOut" }
            }
            style={{
              willChange: "transform, opacity",
            }}
            className="w-17 h-24 bg-linear-to-b from-white to-slate-100 border border-slate-300 rounded-b-sm shadow-md p-2 flex flex-col justify-between"
          >
            {/* A4 ডকুমেন্টের উপরের হেডার অংশ */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-xs bg-cyan-500 shrink-0" />
                <div className="space-y-1 w-full">
                  <div className="h-1 w-full bg-slate-700 rounded-full" />
                  <div className="h-1 w-3/4 bg-slate-400 rounded-full" />
                </div>
              </div>
              <div className="h-px w-full bg-slate-200" />
            </div>

            {/* A4 ডকুমেন্টের মাঝখানের টেক্সট লাইন */}
            <div className="space-y-1">
              <div className="h-1 w-full bg-slate-300 rounded-full" />
              <div className="h-1 w-5/6 bg-slate-300 rounded-full" />
              <div className="h-1 w-full bg-slate-300 rounded-full" />
              <div className="h-1 w-4/6 bg-cyan-500 rounded-full" />
            </div>

            {/* A4 ডকুমেন্টের নিচের সিগনেচার/স্ট্যাম্প লাইন */}
            <div className="flex justify-end pt-1">
              <div className="h-1 w-5 bg-slate-400 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
