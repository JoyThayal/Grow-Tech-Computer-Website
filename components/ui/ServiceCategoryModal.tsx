"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, Globe, X, ArrowUpRight } from "lucide-react";

interface ServiceCategoryModalProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function ServiceCategoryModal({
  isOpen,
  onClose,
}: ServiceCategoryModalProps) {
  const router = useRouter();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.push("/");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200/90 dark:border-neutral-800 p-6 sm:p-7 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)]"
          >
            {/* Top Bar: Label & Minimal Close Button */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-neutral-800">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-neutral-500">
                Grow Tech · Service Desk
              </span>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title & Subtitle */}
            <div className="pt-5 pb-5 space-y-1.5">
              <h3 className="text-xl sm:text-[22px] font-bold text-slate-900 dark:text-white tracking-tight">
                Select a service category
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-500 dark:text-neutral-400 leading-relaxed">
                Choose the department that best matches your requirement to view
                rates and book an appointment.
              </p>
            </div>

            {/* Clean Minimal Option Rows */}
            <div className="space-y-2.5">
              <Link
                href="/repair"
                onClick={onClose}
                className="group flex items-center justify-between gap-3.5 p-3.5 rounded-xl bg-slate-50/70 dark:bg-neutral-800/50 border border-slate-200/80 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-neutral-900 border border-slate-200/90 dark:border-neutral-700 text-slate-700 dark:text-neutral-200 flex items-center justify-center shrink-0 group-hover:border-[#cb784a]/50 group-hover:text-[#cb784a] transition-colors">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      PC & Laptop Repair
                    </div>
                    <div className="text-xs text-slate-500 dark:text-neutral-400 truncate mt-0.5">
                      Hardware diagnostics, upgrades & chip-level fixes
                    </div>
                  </div>
                </div>

                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </Link>

              <Link
                href="/cyber-cafe"
                onClick={onClose}
                className="group flex items-center justify-between gap-3.5 p-3.5 rounded-xl bg-slate-50/70 dark:bg-neutral-800/50 border border-slate-200/80 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-neutral-900 border border-slate-200/90 dark:border-neutral-700 text-slate-700 dark:text-neutral-200 flex items-center justify-center shrink-0 group-hover:border-cyan-500/50 group-hover:text-cyan-600 transition-colors">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      Cyber Cafe & Digital
                    </div>
                    <div className="text-xs text-slate-500 dark:text-neutral-400 truncate mt-0.5">
                      Online portals, govt. cards, printing & xerox
                    </div>
                  </div>
                </div>

                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </Link>
            </div>

            {/* Minimal Footer Link */}
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between text-xs text-slate-500 dark:text-neutral-400">
              <span>Not sure which to pick?</span>
              <Link
                href="/contact"
                onClick={onClose}
                className="font-medium text-slate-900 dark:text-white hover:underline underline-offset-4"
              >
                Talk to our team →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
