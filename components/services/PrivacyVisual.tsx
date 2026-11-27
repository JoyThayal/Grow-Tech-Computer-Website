"use client";

import { motion } from "framer-motion";

interface VisualProps {
  isHovered?: boolean;
}

export default function PrivacyVisual({ isHovered = false }: VisualProps) {
  return (
    <div className="relative w-full h-44 flex items-center justify-center select-none">
      {/* সূক্ষ্ম ডটেড ব্যাকগ্রাউন্ড */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(circle at center, black 40%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 40%, transparent 75%)",
        }}
      />

      {/* হোভার করলে পেছনে নরম সায়ান গ্লো */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.32 : 0,
          scale: isHovered ? 1.15 : 0.85,
        }}
        transition={{ duration: 0.35 }}
        className="absolute w-40 h-28 bg-cyan-400 rounded-full blur-2xl pointer-events-none"
      />

      <div className="relative z-10 flex items-center justify-center">
        {/* ১. বামদিকে স্লিক সিলভার ডকুমেন্ট ফোল্ডার */}
        <motion.div
          animate={{
            borderColor: isHovered ? "#06b6d4" : "#cbd5e1",
          }}
          transition={{ duration: 0.3 }}
          className="relative w-36 h-26 bg-linear-to-b from-white to-slate-100 border-2 rounded-2xl p-3 shadow-sm flex flex-col justify-between overflow-hidden"
        >
          {/* ফোল্ডারের উপরের ট্যাব বার */}
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-1.5">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-6 h-1.5 rounded-full bg-slate-200" />
            </div>
            <span className="text-[8px] font-mono font-bold text-slate-400">
              SAFE-DATA
            </span>
          </div>

          {/* ভেতরের গোপন ডকুমেন্ট লাইনগুলো (হোভার করলে সিকিউর ব্লার/মাস্ক হয়ে যাবে) */}
          <div className="space-y-1.5 my-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-cyan-500/80" />
              <motion.div
                animate={{
                  backgroundColor: isHovered ? "#bae6fd" : "#e2e8f0",
                  width: isHovered ? "75%" : "65%",
                }}
                className="h-1.5 rounded-full"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-slate-400" />
              <motion.div
                animate={{
                  backgroundColor: isHovered ? "#bae6fd" : "#e2e8f0",
                  width: isHovered ? "55%" : "80%",
                }}
                className="h-1.5 rounded-full"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-xs bg-slate-400" />
              <motion.div
                animate={{
                  backgroundColor: isHovered ? "#bae6fd" : "#e2e8f0",
                  width: isHovered ? "65%" : "50%",
                }}
                className="h-1.5 rounded-full"
              />
            </div>
          </div>

          {/* নিচের প্রোটেকশন স্ট্যাটাস */}
          <div className="flex items-center gap-1">
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                isHovered ? "bg-emerald-500" : "bg-slate-400"
              }`}
            />
            <span className="text-[8px] font-mono font-bold text-slate-500">
              {isHovered ? "PROTECTED" : "PRIVATE"}
            </span>
          </div>

          {/* হোভার করলে ফোল্ডারের ওপর দিয়ে স্ক্যান লাইন */}
          {isHovered && (
            <motion.div
              animate={{ y: [-20, 110] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 top-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_#22d3ee] pointer-events-none"
            />
          )}
        </motion.div>

        {/* ২. ফোল্ডারের ডান-নিচের কোণায় বসা আসল মেটালিক প্যাডলক (Padlock) */}
        <motion.div
          animate={{
            scale: isHovered ? 1.08 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="relative -ml-6 mt-8 z-20 w-14 h-16 flex items-center justify-center drop-shadow-md"
        >
          <svg viewBox="0 0 64 72" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="padlockSilver" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* তালার উপরের স্টিল আংটা (হোভার করলে নিচে নেমে লক হয়ে যাবে!) */}
            <motion.path
              d="M 20 32 L 20 20 A 12 12 0 0 1 44 20 L 44 32"
              fill="none"
              strokeWidth="5.5"
              strokeLinecap="round"
              animate={{
                y: isHovered ? 5 : -2,
                stroke: isHovered ? "#06b6d4" : "#64748b",
              }}
              transition={{ type: "spring", stiffness: 350, damping: 16 }}
            />

            {/* তালার মেইন বডি */}
            <rect
              x="12"
              y="32"
              width="40"
              height="32"
              rx="7"
              fill="url(#padlockSilver)"
              stroke={isHovered ? "#06b6d4" : "#64748b"}
              strokeWidth="2"
            />

            {/* তালার মাঝখানের চাবির ফুটো (Keyhole) */}
            <motion.circle
              cx="32"
              cy="45"
              r="3.2"
              animate={{ fill: isHovered ? "#06b6d4" : "#334155" }}
            />
            <motion.path
              d="M 30.5 47 L 33.5 47 L 34.2 54 L 29.8 54 Z"
              animate={{ fill: isHovered ? "#06b6d4" : "#334155" }}
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
