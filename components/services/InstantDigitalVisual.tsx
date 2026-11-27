"use client";

import { motion } from "framer-motion";

interface VisualProps {
  isHovered?: boolean;
}

const steps = [
  { id: 1, label: "PAN / Aadhaar Update", status: "Verified" },
  { id: 2, label: "Govt. Job & Exam Form", status: "Uploaded" },
  { id: 3, label: "Utility & Bill Payment", status: "Paid" },
];

const CYCLE = 4.6;

export default function InstantDigitalVisual({
  isHovered = false,
}: VisualProps) {
  return (
    <div className="relative w-full sm:w-64 lg:w-72 h-60 sm:h-64 flex items-center justify-center shrink-0 select-none">
      {/* Dotted Background */}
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

      {/* Ambient Glow */}
      <motion.div
        animate={{
          scale: isHovered ? 1.15 : 0.85,
          opacity: isHovered ? 0.28 : 0,
        }}
        transition={{ duration: 0.4 }}
        className="absolute w-44 h-44 bg-cyan-400 rounded-full blur-2xl pointer-events-none"
      />

      {/* Main Digital Portal */}
      <motion.div
        animate={{
          borderColor: isHovered ? "#22d3ee" : "#e2e8f0",
          boxShadow: isHovered
            ? "0 12px 24px -6px rgba(6, 182, 212, 0.16)"
            : "0 4px 12px -2px rgba(15, 23, 42, 0.05)",
        }}
        transition={{ duration: 0.35 }}
        className="relative z-10 w-60 bg-white border rounded-2xl p-3.5 overflow-hidden"
      >
        {/* Window Header */}
        <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400/90" />
            <span className="w-2 h-2 rounded-full bg-amber-400/90" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
          </div>

          <span className="text-[8.5px] font-mono font-bold tracking-wider text-cyan-700 bg-cyan-50 border border-cyan-200/70 px-2 py-0.5 rounded-full">
            DIGITAL-PORTAL
          </span>
        </div>

        {/* Service Steps */}
        <div className="space-y-1.5">
          {steps.map((step, index) => {
            const tStart = 0.24 + index * 0.16;
            const tActive = tStart + 0.05;

            const stepTransition = {
              duration: CYCLE,
              times: [0, tStart, tActive, 0.88, 1],
              repeat: Infinity,
              repeatType: "loop" as const,
              ease: "easeInOut" as const,
            };

            return (
              <motion.div
                key={step.id}
                animate={
                  isHovered
                    ? {
                        backgroundColor: [
                          "#ffffff",
                          "#ffffff",
                          "#f8fafc",
                          "#f8fafc",
                          "#ffffff",
                        ],
                        borderColor: [
                          "#f1f5f9",
                          "#f1f5f9",
                          "#bae6fd",
                          "#bae6fd",
                          "#f1f5f9",
                        ],
                      }
                    : {
                        backgroundColor: "#ffffff",
                        borderColor: "#f1f5f9",
                      }
                }
                transition={isHovered ? stepTransition : { duration: 0.25 }}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-xl border"
              >
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={
                      isHovered
                        ? {
                            backgroundColor: [
                              "#cbd5e1",
                              "#cbd5e1",
                              "#06b6d4",
                              "#06b6d4",
                              "#cbd5e1",
                            ],
                          }
                        : { backgroundColor: "#cbd5e1" }
                    }
                    transition={isHovered ? stepTransition : { duration: 0.25 }}
                    className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0"
                  >
                    ✓
                  </motion.div>

                  <span className="text-[11px] font-semibold text-slate-700">
                    {step.label}
                  </span>
                </div>

                <motion.span
                  animate={
                    isHovered
                      ? {
                          opacity: [0.4, 0.4, 1, 1, 0.4],
                          color: [
                            "#94a3b8",
                            "#94a3b8",
                            "#0891b2",
                            "#0891b2",
                            "#94a3b8",
                          ],
                        }
                      : { opacity: 0.4, color: "#94a3b8" }
                  }
                  transition={isHovered ? stepTransition : { duration: 0.25 }}
                  className="text-[8.5px] font-bold uppercase tracking-wider"
                >
                  {step.status}
                </motion.span>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="relative mt-2.5 h-7 rounded-lg bg-slate-100 border border-slate-200/80 flex items-center justify-center overflow-hidden">
          <motion.div
            animate={
              isHovered
                ? {
                    scaleX: [0, 0, 1, 1, 0],
                    opacity: [0, 1, 1, 1, 0],
                  }
                : { scaleX: 0, opacity: 0 }
            }
            transition={
              isHovered
                ? {
                    duration: CYCLE,
                    times: [0, 0.2, 0.64, 0.88, 1],
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "linear",
                  }
                : { duration: 0.25 }
            }
            style={{
              transformOrigin: "left",
              willChange: "transform, opacity",
            }}
            className="absolute inset-0 bg-emerald-500/15"
          />

          {/* Button Text States */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            {!isHovered ? (
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span className="text-[10px] font-bold text-slate-600">
                  Submit Forms
                </span>
              </div>
            ) : (
              <>
                {/* Submit Forms */}
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: [1, 1, 0, 0, 1] }}
                  transition={{
                    duration: CYCLE,
                    times: [0, 0.17, 0.21, 0.93, 1],
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "linear",
                  }}
                  style={{ willChange: "opacity" }}
                  className="absolute flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span className="text-[10px] font-bold text-slate-600">
                    Submit Forms
                  </span>
                </motion.div>

                {/* Processing */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
                  transition={{
                    duration: CYCLE,
                    times: [0, 0.19, 0.23, 0.59, 0.63, 1],
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "linear",
                  }}
                  style={{ willChange: "opacity" }}
                  className="absolute flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span className="text-[10px] font-bold text-cyan-700">
                    Processing...
                  </span>
                </motion.div>

                {/* Completed */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
                  transition={{
                    duration: CYCLE,
                    times: [0, 0.61, 0.66, 0.88, 0.93, 1],
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "linear",
                  }}
                  style={{ willChange: "opacity" }}
                  className="absolute flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-bold text-emerald-700">
                    All Forms Submitted ✓
                  </span>
                </motion.div>
              </>
            )}
          </div>
        </div>

        {/* Animated Mouse Cursor */}
        <motion.svg
          viewBox="0 0 24 24"
          className="w-5 h-5 absolute bottom-1.5 right-3 z-20 drop-shadow-sm pointer-events-none"
          animate={
            isHovered
              ? {
                  x: [14, -6, -6, -6, 14],
                  y: [14, -2, -2, -2, 14],
                  scale: [1, 1, 0.82, 1, 1],
                  opacity: [0, 1, 1, 1, 0],
                }
              : { x: 14, y: 14, scale: 1, opacity: 0 }
          }
          transition={
            isHovered
              ? {
                  duration: CYCLE,
                  times: [0, 0.14, 0.19, 0.88, 1],
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }
              : { duration: 0.25 }
          }
          style={{ willChange: "transform, opacity" }}
        >
          <path
            d="M4 3L20 11L12 13.5L9.5 21L4 3Z"
            fill="#0f172a"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
