"use client";

import { motion } from "framer-motion";

interface VisualProps {
  isHovered?: boolean;
}

const fanRgbColors = [
  ["#22d3ee", "#a855f7", "#ec4899", "#22d3ee"], // Fan 1 cycle
  ["#a855f7", "#ec4899", "#10b981", "#a855f7"], // Fan 2 cycle
  ["#ec4899", "#10b981", "#22d3ee", "#ec4899"], // Fan 3 cycle
];

export default function CustomPcVisual({ isHovered = false }: VisualProps) {
  return (
    <div className="relative w-full sm:w-72 lg:w-80 h-48 sm:h-52 flex items-center justify-center shrink-0 select-none">
      {/* সূক্ষ্ম ডটেড ব্যাকগ্রাউন্ড */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(circle at center, black 45%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 45%, transparent 80%)",
        }}
      />

      {/* রিয়েলিস্টিক ডেস্কটপ পিসি সেটআপ (Monitor + Keyboard/Mouse + RGB Gaming PC Tower) */}
      <div className="relative z-10 flex items-end gap-3.5 px-2">
        {/* ১. বামদিকে স্লিম বেজেল মনিটর, কিবোর্ড ও মাউস */}
        <div className="flex flex-col items-center">
          {/* মনিটর ফ্রেম */}
          <motion.div
            animate={{
              borderColor: isHovered ? "#22d3ee" : "#94a3b8",
              boxShadow: isHovered
                ? "0 10px 25px -4px rgba(6, 182, 212, 0.28)"
                : "0 6px 14px rgba(15, 23, 42, 0.12)",
            }}
            transition={{ duration: 0.35 }}
            className="w-32 h-22 bg-linear-to-b from-slate-700 to-slate-900 rounded-xl border-2 p-1.5 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="w-full h-full bg-linear-to-br from-slate-900 via-slate-950 to-slate-900 rounded-lg p-2 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -top-6 -left-6 w-20 h-24 bg-white/4 rotate-25 pointer-events-none" />

              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                </div>
                <motion.span
                  animate={{
                    backgroundColor: isHovered ? "#22d3ee" : "#475569",
                  }}
                  className="w-4 h-1 rounded-full"
                />
              </div>

              {/* মনিটরের পারফরম্যান্স বার */}
              <div className="flex items-end gap-1.5 h-8 px-1">
                {[45, 75, 55, 95, 70, 100].map((height, idx) => (
                  <motion.div
                    key={idx}
                    animate={{
                      height: isHovered ? `${height}%` : "28%",
                      backgroundColor: isHovered ? "#22d3ee" : "#475569",
                    }}
                    transition={{
                      duration: 0.4,
                      delay: isHovered ? idx * 0.05 : 0,
                    }}
                    className="flex-1 rounded-t-xs"
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* মনিটর স্ট্যান্ড */}
          <div className="w-4 h-3 bg-linear-to-r from-slate-300 via-slate-100 to-slate-400 border-x border-slate-400/60" />
          <div className="w-12 h-1.5 bg-linear-to-b from-slate-200 to-slate-400 rounded-full border border-slate-400/50 mb-2 shadow-2xs" />

          {/* RGB কিবোর্ড ও মাউস */}
          <div className="flex items-center gap-1.5">
            <motion.div
              animate={{
                borderColor: isHovered ? "#a855f7" : "#94a3b8",
                boxShadow: isHovered
                  ? "0 2px 10px rgba(168, 85, 247, 0.35)"
                  : "none",
              }}
              className="w-22 h-3.5 bg-linear-to-b from-slate-200 to-slate-300 rounded-md border flex items-center justify-center gap-0.5 px-1 shadow-2xs relative overflow-hidden"
            >
              {[...Array(8)].map((_, k) => (
                <span
                  key={k}
                  className={`w-1.5 h-1.5 rounded-2xs transition-colors duration-300 ${
                    isHovered ? "bg-slate-900" : "bg-slate-600"
                  }`}
                />
              ))}
              {/* কিবোর্ডের নিচে RGB আন্ডারগ্লো */}
              {isHovered && (
                <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500" />
              )}
            </motion.div>

            {/* RGB মাউস */}
            <motion.div
              animate={{
                borderColor: isHovered ? "#ec4899" : "#94a3b8",
              }}
              className="w-3 h-4 bg-linear-to-b from-slate-200 to-slate-400 rounded-full border flex justify-center pt-0.5 shadow-2xs"
            >
              <span
                className={`w-0.5 h-1 rounded-full ${
                  isHovered ? "bg-pink-500" : "bg-slate-600"
                }`}
              />
            </motion.div>
          </div>
        </div>

        {/* ২. ডানদিকে রিয়েলিস্টিক RGB Gaming CPU Cabinet Tower */}
        <motion.div
          animate={{
            borderColor: isHovered ? "#a855f7" : "#94a3b8",
            boxShadow: isHovered
              ? "0 14px 30px -6px rgba(168, 85, 247, 0.35)"
              : "0 8px 18px -4px rgba(15, 23, 42, 0.14)",
          }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="w-24 h-38 bg-linear-to-b from-slate-200 via-slate-300 to-slate-400 rounded-2xl border-2 p-1.5 flex flex-col justify-between overflow-hidden"
        >
          {/* উপরের I/O প্যানেল ও RGB পাওয়ার বাটন */}
          <div className="flex items-center justify-between px-1 pb-1 border-b border-slate-400/60">
            <div className="flex gap-0.5">
              <span className="w-2 h-0.5 bg-slate-600 rounded-full" />
              <span className="w-1 h-0.5 bg-slate-600 rounded-full" />
            </div>
            <motion.span
              animate={
                isHovered
                  ? {
                      backgroundColor: [
                        "#22d3ee",
                        "#a855f7",
                        "#ec4899",
                        "#22d3ee",
                      ],
                      boxShadow: "0 0 8px #a855f7",
                    }
                  : { backgroundColor: "#64748b", boxShadow: "none" }
              }
              transition={{ repeat: isHovered ? Infinity : 0, duration: 2.5 }}
              className="w-2 h-2 rounded-full border border-white/60"
            />
          </div>

          {/* টেম্পার্ড গ্লাস চেম্বার (ভেতরে ফুল RGB হার্ডওয়্যার) */}
          <div className="relative flex-1 my-1 bg-linear-to-br from-slate-900 via-slate-950 to-slate-900 rounded-xl border border-slate-600 p-1.5 flex justify-between gap-1 overflow-hidden">
            {/* ভেতরের সফট RGB অ্যাম্বিয়েন্ট ব্যাকলাইট */}
            {isHovered && (
              <motion.div
                animate={{ opacity: [0.18, 0.3, 0.18] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-linear-to-b from-cyan-500/20 via-purple-500/25 to-pink-500/20 pointer-events-none"
              />
            )}

            {/* গ্লাস রিফ্লেকশন */}
            <div className="absolute -top-4 -left-4 w-14 h-28 bg-white/6 rotate-20 pointer-events-none" />

            {/* বামপাশে RGB CPU Liquid Cooler ও RGB GPU */}
            <div className="flex-1 flex flex-col justify-between py-0.5 relative z-10">
              {/* CPU লিকুইড কুলার পাম্প (RGB Ring) */}
              <motion.div
                animate={
                  isHovered
                    ? {
                        borderColor: [
                          "#22d3ee",
                          "#ec4899",
                          "#a855f7",
                          "#22d3ee",
                        ],
                        boxShadow: "0 0 10px rgba(236, 72, 153, 0.55)",
                      }
                    : { borderColor: "#475569", boxShadow: "none" }
                }
                transition={{ repeat: isHovered ? Infinity : 0, duration: 2.4 }}
                className="w-5 h-5 rounded-full bg-slate-800 border-2 flex items-center justify-center mx-auto mt-1"
              >
                <motion.span
                  animate={
                    isHovered
                      ? {
                          backgroundColor: [
                            "#ec4899",
                            "#22d3ee",
                            "#10b981",
                            "#ec4899",
                          ],
                        }
                      : { backgroundColor: "#64748b" }
                  }
                  transition={{
                    repeat: isHovered ? Infinity : 0,
                    duration: 2.4,
                  }}
                  className="w-2 h-2 rounded-full"
                />
              </motion.div>

              {/* গ্রাফিক্স কার্ড (GPU-এর ওপর রেইনবো RGB স্ট্রিপ) */}
              <div className="w-full h-4 rounded-xs bg-slate-800 border border-slate-700 p-0.5 flex flex-col justify-between overflow-hidden">
                <div
                  className={`w-full h-0.5 rounded-full transition-all duration-300 ${
                    isHovered
                      ? "bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_6px_#a855f7]"
                      : "bg-slate-600"
                  }`}
                />
                <span className="w-3 h-0.5 bg-slate-600 rounded-full" />
              </div>
            </div>

            {/* ডানদিকের ৩টি ঘূর্ণায়মান মাল্টিকালার RGB কুলিং ফ্যান */}
            <div className="w-6 flex flex-col justify-between items-center border-l border-slate-800 pl-1 relative z-10">
              {[0, 1, 2].map((fan) => (
                <motion.div
                  key={fan}
                  animate={
                    isHovered
                      ? {
                          borderColor: fanRgbColors[fan][0],
                          boxShadow: `inset 0 0 7px ${fanRgbColors[fan][0]}`,
                        }
                      : { borderColor: "#475569", boxShadow: "none" }
                  }
                  transition={{
                    repeat: isHovered ? Infinity : 0,
                    duration: 2.5,
                    ease: "linear",
                  }}
                  className="w-5 h-5 rounded-full border bg-slate-900 flex items-center justify-center"
                >
                  <motion.svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
                    transition={
                      isHovered
                        ? {
                            repeat: Infinity,
                            duration: 0.65,
                            ease: "linear",
                          }
                        : { duration: 0.4 }
                    }
                    style={{ willChange: "transform" }}
                  >
                    <motion.path
                      d="M12 12 L12 3 A9 9 0 0 1 19 7 Z M12 12 L21 12 A9 9 0 0 1 17 19 Z M12 12 L12 21 A9 9 0 0 1 5 17 Z M12 12 L3 12 A9 9 0 0 1 7 5 Z"
                      animate={
                        isHovered
                          ? { fill: fanRgbColors[fan] }
                          : { fill: "#64748b" }
                      }
                      transition={{
                        repeat: isHovered ? Infinity : 0,
                        duration: 2.5,
                        ease: "linear",
                      }}
                    />
                    <circle cx="12" cy="12" r="2.5" fill="#0f172a" />
                  </motion.svg>
                </motion.div>
              ))}
            </div>
          </div>

          {/* নিচের মেটালিক বেস */}
          <div className="h-2 bg-slate-800 rounded-xs border border-slate-600/60" />
        </motion.div>
      </div>
    </div>
  );
}
