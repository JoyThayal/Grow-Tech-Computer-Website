"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Wrench, Printer, PhoneCall } from "lucide-react";

const servicePages = [
  {
    name: "PC & Laptop Repair",
    href: "/repair",
    icon: Wrench,
    desc: "Diagnostics & chip-level fixes",
  },
  {
    name: "Cyber Cafe & Forms",
    href: "/cyber-cafe",
    icon: Printer,
    desc: "Prints, Xerox & online cards",
  },
];

const homeSections = [
  { name: "Overview", href: "/#services" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Why Us", href: "/#why-us" },
  { name: "Rates", href: "/#rates" },
  { name: "Before & After", href: "/#before-after" },
  { name: "Reviews", href: "/#testimonials" },
];

// ❄️ পিল ন্যাভবারের ভেতরের সূক্ষ্ম তুষারকণা
const PILL_SNOW = [
  { id: 1, left: "12%", size: 2.5, duration: 4.5, delay: 0.2, drift: 6 },
  { id: 2, left: "32%", size: 3, duration: 5.2, delay: 1.1, drift: -7 },
  { id: 3, left: "54%", size: 2.5, duration: 4.8, delay: 1.9, drift: 5 },
  { id: 4, left: "74%", size: 3, duration: 5.5, delay: 0.6, drift: -6 },
  { id: 5, left: "89%", size: 2.5, duration: 4.3, delay: 1.4, drift: 5 },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleOpenServices = () => {
      if (window.innerWidth < 768) {
        setIsOpen(true);
      } else {
        setDropdown("services");
      }
    };

    window.addEventListener("open-nav-services", handleOpenServices);
    return () =>
      window.removeEventListener("open-nav-services", handleOpenServices);
  }, []);

  return (
    <header className="w-full fixed top-0 left-0 z-50 px-2.5 py-2.5 sm:p-5">
      <nav className="relative max-w-7xl mx-auto bg-black/25 backdrop-blur-md border border-white/20 flex items-center justify-between gap-2 rounded-full px-3 sm:px-6 py-1.5 sm:py-2 text-white shadow-[0_8px_30px_rgba(255,255,255,0.06)]">
        {/* ❄️ পিল ন্যাভবারের ভেতরে ও কিনারায় সূক্ষ্ম উইন্টার ফ্রস্ট ও তুষারকণা */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
        >
          {/* ওপরের আইসি শিমার লাইন */}
          <div className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/60 to-transparent" />

          {/* পিলের ভেতরে ঝরে পড়া সূক্ষ্ম তুষারকণা */}
          {PILL_SNOW.map((flake) => (
            <motion.span
              key={flake.id}
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
              }}
              animate={{
                y: [-6, 56],
                x: [0, flake.drift, 0],
                opacity: [0, 0.85, 0.6, 0],
              }}
              transition={{
                duration: flake.duration,
                delay: flake.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-0 rounded-full bg-white shadow-[0_0_5px_#ffffff]"
            />
          ))}

          {/* নিচের বর্ডারে হালকা বরফের আভা */}
          <div className="absolute inset-x-10 bottom-0 h-px bg-linear-to-r from-transparent via-white/45 to-transparent" />
        </div>

        {/* Logo + Clean Minimal Brand Tag */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="relative z-10 flex items-center gap-2 sm:gap-3.5 group min-w-0 shrink"
        >
          <Image
            src="/images/logo.png"
            width={90}
            height={90}
            alt="Grow Tech Logo"
            className="w-13 sm:w-18 md:w-20 object-contain shrink-0"
            priority
          />

          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="h-4 sm:h-5 w-px bg-white/25 shrink-0" />
            <div className="flex flex-col leading-none min-w-0">
              <span className="text-[9.5px] sm:text-[11px] lg:text-xs font-mono font-bold tracking-[0.14em] sm:tracking-[0.22em] uppercase bg-linear-to-r from-cyan-200 via-white to-cyan-100 bg-clip-text text-transparent group-hover:from-white group-hover:to-cyan-300 transition-all truncate">
                Computer Solutions
              </span>
              <span className="hidden lg:block text-[9px] font-mono tracking-[0.18em] text-white/65 uppercase mt-1 truncate">
                Sales · Repair · Cyber Cafe
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop & Tablet Menu */}
        <div className="relative z-10 hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium shrink-0">
          <Link href="/" className="hover:text-cyan-200 transition">
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdown("services")}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setDropdown(dropdown === "services" ? null : "services")
              }
              className="flex items-center gap-1 hover:text-cyan-200 transition py-2 cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${dropdown === "services" ? "rotate-180 text-cyan-200" : ""}`}
              />
            </button>
            <AnimatePresence>
              {dropdown === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-64 bg-slate-950/95 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl flex flex-col gap-1"
                >
                  {servicePages.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDropdown(null)}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition"
                      >
                        <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Explore Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdown("explore")}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setDropdown(dropdown === "explore" ? null : "explore")
              }
              className="flex items-center gap-1 hover:text-cyan-200 transition py-2 cursor-pointer"
            >
              <span>Explore</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${dropdown === "explore" ? "rotate-180 text-cyan-200" : ""}`}
              />
            </button>
            <AnimatePresence>
              {dropdown === "explore" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 lg:left-0 lg:right-auto w-44 bg-slate-950/95 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl flex flex-col gap-1 text-xs"
                >
                  {homeSections.map((sec) => (
                    <Link
                      key={sec.href}
                      href={sec.href}
                      onClick={() => setDropdown(null)}
                      className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-cyan-300 transition"
                    >
                      {sec.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* 📱 Mobile Contact Icon Only */}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            aria-label="Contact Us"
            className="sm:hidden w-8 h-8 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-cyan-100 active:scale-95 transition shadow-sm shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
          </Link>

          {/* 💻 Tablet & Desktop Contact Button */}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="hidden sm:inline-flex bg-white text-slate-950 font-semibold px-4 py-1.5 rounded-full hover:bg-cyan-100 transition text-xs md:text-sm shadow-sm whitespace-nowrap"
          >
            Contact Us
          </Link>

          {/* Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="md:hidden w-8 h-8 sm:w-9 sm:h-9 flex flex-col items-center justify-center gap-1 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer shrink-0"
          >
            <motion.span
              animate={
                isOpen
                  ? { rotate: 45, y: 5.5, backgroundColor: "#22d3ee" }
                  : { rotate: 0, y: 0, backgroundColor: "#fff" }
              }
              className="w-4 h-0.5 rounded-full block"
            />
            <motion.span
              animate={
                isOpen
                  ? { opacity: 0 }
                  : { opacity: 1, backgroundColor: "#fff" }
              }
              className="w-4 h-0.5 rounded-full block"
            />
            <motion.span
              animate={
                isOpen
                  ? { rotate: -45, y: -5.5, backgroundColor: "#22d3ee" }
                  : { rotate: 0, y: 0, backgroundColor: "#fff" }
              }
              className="w-4 h-0.5 rounded-full block"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 mx-auto max-w-lg bg-slate-950/95 backdrop-blur-2xl border border-white/20 rounded-2xl p-4 flex flex-col gap-2.5 max-h-[82vh] overflow-y-auto text-white shadow-2xl"
          >
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="py-2 px-3 rounded-xl text-sm font-semibold hover:bg-white/10 hover:text-cyan-300 transition"
            >
              Home
            </Link>

            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-3 pt-1">
              Services
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {servicePages.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {item.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-3 pt-1">
              Explore Sections
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {homeSections.map((sec) => (
                <Link
                  key={sec.href}
                  href={sec.href}
                  onClick={() => setIsOpen(false)}
                  className="py-2 px-3 text-xs text-slate-200 hover:text-cyan-300 rounded-xl bg-white/5 hover:bg-white/10 transition truncate"
                >
                  {sec.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
