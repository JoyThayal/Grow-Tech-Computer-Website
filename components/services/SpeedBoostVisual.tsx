"use client";

import { motion } from "framer-motion";

interface VisualProps {
  isHovered?: boolean;
}

export default function SpeedBoostVisual({ isHovered = false }: VisualProps) {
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
        className="absolute w-44 h-20 bg-cyan-400 rounded-full blur-2xl pointer-events-none"
      />

      {/* রিয়েলিস্টিক NVMe M.2 SSD SVG (হালকা তির্যক অ্যাঙ্গেলে ৩ডি লুকের জন্য) */}
      <motion.div
        animate={{
          y: isHovered ? -3 : 0,
          rotate: isHovered ? -6 : -8,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
        className="relative z-10 w-56 h-24 flex items-center justify-center drop-shadow-lg"
      >
        <svg viewBox="0 0 260 100" className="w-full h-full overflow-visible">
          <defs>
            {/* মেটালিক হিটসিঙ্ক গ্রেডিয়েন্ট */}
            <linearGradient id="heatsinkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            {/* গোল্ডেন পিন গ্রেডিয়েন্ট */}
            <linearGradient id="goldPin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
          </defs>

          {/* ১. আসল সবুজ/কালো পিসিবি (PCB) বোর্ড ও M-Key নচ (বামদিকে কাটা খাঁজ) */}
          <path
            d="M 18 24 
               L 36 24 L 36 33 L 43 33 L 43 24 
               L 242 24 
               L 242 44 A 6 6 0 0 0 242 56 L 242 76 
               L 43 76 L 43 69 L 36 69 L 36 76 
               L 18 76 Z"
            fill="#090d16"
            stroke={isHovered ? "#22d3ee" : "#334155"}
            strokeWidth="1.5"
          />

          {/* ২. বামদিকের আসল গোল্ডেন M.2 কানেক্টর পিনগুলো */}
          {/* উপরের ছোট পিন সেকশন */}
          <g fill="url(#goldPin)">
            <rect x="21" y="25" width="2.2" height="8" rx="0.5" />
            <rect x="25" y="25" width="2.2" height="8" rx="0.5" />
            <rect x="29" y="25" width="2.2" height="8" rx="0.5" />
            <rect x="33" y="25" width="2.2" height="8" rx="0.5" />
          </g>
          {/* নিচের বড় পিন সেকশন */}
          <g fill="url(#goldPin)">
            {[...Array(14)].map((_, i) => (
              <rect
                key={i}
                x={21 + i * 3.5}
                y={67}
                width="2"
                height="8"
                rx="0.5"
              />
            ))}
          </g>
          {/* মাঝখানের গোল্ডেন কন্টাক্ট পিন */}
          <g fill="url(#goldPin)">
            {[...Array(16)].map((_, i) => (
              <rect
                key={`mid-${i}`}
                x={19}
                y={35 + i * 1.9}
                width="14"
                height="1.1"
                rx="0.3"
              />
            ))}
          </g>

          {/* ৩. স্লিক মেটালিক হিটসিঙ্ক (Heatsink Armor) */}
          <rect
            x="48"
            y="27"
            width="184"
            height="46"
            rx="3"
            fill="url(#heatsinkGrad)"
            stroke="#334155"
            strokeWidth="1"
          />

          {/* হিটসিঙ্কের কুলিং ফিনস (খাঁজকাটা মেটালিক লাইন) */}
          <line
            x1="54"
            y1="33"
            x2="226"
            y2="33"
            stroke="#334155"
            strokeWidth="1"
          />
          <line
            x1="54"
            y1="67"
            x2="226"
            y2="67"
            stroke="#334155"
            strokeWidth="1"
          />

          {/* হিটসিঙ্কের মাঝখানের ব্র্যান্ড স্ট্রিপ ও টেক্সট */}
          <rect
            x="56"
            y="38"
            width="168"
            height="24"
            rx="2"
            fill="#020617"
            stroke={isHovered ? "rgba(34, 211, 238, 0.4)" : "#1e293b"}
            strokeWidth="1"
          />

          {/* M.2 NVMe লেবেল */}
          <text
            x="66"
            y="53"
            fill={isHovered ? "#22d3ee" : "#e2e8f0"}
            fontSize="10"
            fontFamily="monospace"
            fontWeight="bold"
            letterSpacing="1"
          >
            NVMe M.2
          </text>

          <text
            x="130"
            y="52"
            fill="#64748b"
            fontSize="7.5"
            fontFamily="monospace"
            fontWeight="bold"
          >
            PCIe 4.0
          </text>

          {/* ডানদিকের অ্যাক্টিভিটি এলইডি ডট */}
          <circle
            cx="214"
            cy="50"
            r="2.5"
            fill={isHovered ? "#22d3ee" : "#475569"}
          />

          {/* ৪. হোভার করলে হিটসিঙ্কের ভেতর দিয়ে ছুটে যাওয়া হাই-স্পিড সায়ান লাইট লুপ */}
          {isHovered && (
            <motion.rect
              x="56"
              y="38"
              width="28"
              height="24"
              rx="2"
              fill="#22d3ee"
              opacity="0.25"
              animate={{ x: [0, 140, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
        </svg>
      </motion.div>
    </div>
  );
}
