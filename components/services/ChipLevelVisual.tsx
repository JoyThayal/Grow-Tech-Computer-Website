"use client";

import { motion } from "framer-motion";

interface VisualProps {
  isHovered?: boolean;
}

export default function ChipLevelVisual({ isHovered = false }: VisualProps) {
  return (
    <div className="relative w-full h-56 sm:h-64 lg:h-72 flex items-center justify-center select-none">
      {/* সূক্ষ্ম পিসিবি ডট গ্রিড */}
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

      {/* হোভার করলে সায়ান অ্যাম্বিয়েন্ট গ্লো */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.35 : 0,
          scale: isHovered ? 1.15 : 0.85,
        }}
        transition={{ duration: 0.4 }}
        className="absolute w-44 h-44 bg-cyan-400 rounded-full blur-2xl pointer-events-none"
      />

      {/* পিসিবি সার্কিট ও চিপ */}
      <svg
        viewBox="0 0 260 240"
        className="relative z-10 w-64 h-64 overflow-visible pointer-events-none"
        fill="none"
      >
        {/* ব্যাকগ্রাউন্ড সার্কিট লাইন */}
        <g stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round">
          <path d="M 24 85 H 66 L 82 101 H 92" />
          <path d="M 16 120 H 92" />
          <path d="M 24 155 H 66 L 82 139 H 92" />
          <path d="M 236 85 H 194 L 178 101 H 168" />
          <path d="M 244 120 H 168" />
          <path d="M 236 155 H 194 L 178 139 H 168" />
          <path d="M 110 38 V 82" />
          <path d="M 130 28 V 82" />
          <path d="M 150 38 V 82" />
          <path d="M 110 158 V 202" />
          <path d="M 130 158 V 212" />
          <path d="M 150 158 V 202" />
        </g>

        {/* হোভার করলে সবগুলো সার্কিট লাইন দিয়ে ছুটে যাওয়া সায়ান কারেন্ট পালস */}
        {isHovered && (
          <g
            stroke="#06b6d4"
            strokeWidth="2.3"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 4px rgba(6, 182, 212, 0.75))" }}
          >
            {/* বামদিকের ৩টি লাইন (চিপের ভেতরে ঢুকছে) */}
            <motion.path
              d="M 24 85 H 66 L 82 101 H 92"
              strokeDasharray="16 80"
              animate={{ strokeDashoffset: [96, 0] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 16 120 H 92"
              strokeDasharray="18 80"
              animate={{ strokeDashoffset: [98, 0] }}
              transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 24 155 H 66 L 82 139 H 92"
              strokeDasharray="16 80"
              animate={{ strokeDashoffset: [96, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
            />

            {/* ডানদিকের ৩টি লাইন (চিপের ভেতরে ঢুকছে) */}
            <motion.path
              d="M 236 85 H 194 L 178 101 H 168"
              strokeDasharray="16 80"
              animate={{ strokeDashoffset: [96, 0] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 244 120 H 168"
              strokeDasharray="18 80"
              animate={{ strokeDashoffset: [98, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 236 155 H 194 L 178 139 H 168"
              strokeDasharray="16 80"
              animate={{ strokeDashoffset: [96, 0] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: "linear" }}
            />

            {/* উপরের ৩টি লাইন */}
            <motion.path
              d="M 110 38 V 82"
              strokeDasharray="12 50"
              animate={{ strokeDashoffset: [62, 0] }}
              transition={{ duration: 0.95, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 130 28 V 82"
              strokeDasharray="14 55"
              animate={{ strokeDashoffset: [69, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 150 38 V 82"
              strokeDasharray="12 50"
              animate={{ strokeDashoffset: [62, 0] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: "linear" }}
            />

            {/* নিচের ৩টি লাইন */}
            <motion.path
              d="M 110 202 V 158"
              strokeDasharray="12 50"
              animate={{ strokeDashoffset: [62, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 130 212 V 158"
              strokeDasharray="14 60"
              animate={{ strokeDashoffset: [74, 0] }}
              transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 150 202 V 158"
              strokeDasharray="12 50"
              animate={{ strokeDashoffset: [62, 0] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
            />
          </g>
        )}

        {/* রিয়েলিস্টিক চারকোল মাইক্রোচিপ ও গোল্ডেন পিন */}
        <g>
          {/* গোল্ডেন পিন */}
          <g fill="#eab308">
            {[98, 109, 120, 131, 142].map((yPos, i) => (
              <g key={`side-${i}`}>
                <rect x="85" y={yPos - 1.5} width="7" height="3" rx="1" />
                <rect x="168" y={yPos - 1.5} width="7" height="3" rx="1" />
              </g>
            ))}
            {[108, 119, 130, 141, 152].map((xPos, i) => (
              <g key={`tb-${i}`}>
                <rect x={xPos - 1.5} y="75" width="3" height="7" rx="1" />
                <rect x={xPos - 1.5} y="158" width="3" height="7" rx="1" />
              </g>
            ))}
          </g>

          {/* চিপ বডি */}
          <rect
            x="92"
            y="82"
            width="76"
            height="76"
            rx="14"
            fill="#1e293b"
            stroke={isHovered ? "#22d3ee" : "#475569"}
            strokeWidth="2"
          />
          <rect
            x="104"
            y="94"
            width="52"
            height="52"
            rx="8"
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="1.2"
          />

          {/* চিপের ভেতরের হেলথ পালস ওয়েভ (বাম থেকে ডানে লাইভ সিগন্যাল চলাচলের অ্যানিমেশন) */}
          <path
            d="M 110 120 H 118 L 123 108 L 130 132 L 136 114 L 141 120 H 150"
            stroke="#334155"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {isHovered && (
            <motion.path
              d="M 110 120 H 118 L 123 108 L 130 132 L 136 114 L 141 120 H 150"
              stroke="#22d3ee"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="24 44"
              animate={{ strokeDashoffset: [68, 0] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                filter: "drop-shadow(0 0 4px rgba(34, 211, 238, 0.9))",
              }}
            />
          )}
        </g>

        {/* ডায়াগনস্টিক প্রোব (হোভার করলে উপর-ডানদিক থেকে নেমে এসে চিপের পিনে টাচ করবে!) */}
        <motion.g
          animate={{
            x: isHovered ? 0 : 28,
            y: isHovered ? 0 : -28,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          {/* প্রোব হ্যান্ডেল */}
          <line
            x1="215"
            y1="25"
            x2="178"
            y2="62"
            stroke="#334155"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="210"
            y1="30"
            x2="185"
            y2="55"
            stroke="#06b6d4"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* সূক্ষ্ম গোল্ডেন নিডল টিপ (পিনে টাচ করছে) */}
          <line
            x1="178"
            y1="62"
            x2="154"
            y2="86"
            stroke="#eab308"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* টাচ পয়েন্টে স্পার্ক ডট */}
          {isHovered && (
            <motion.circle
              cx="154"
              cy="86"
              r="4"
              fill="#22d3ee"
              animate={{ scale: [0.8, 1.6, 0.8], opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )}
        </motion.g>
      </svg>
    </div>
  );
}
