"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroItems } from "@/app/data/heroData";

// ❄️ হিরো সেকশনের জন্য হাইড্রেশন-সেফ ও লাইটওয়েট তুষারকণা ডেটা
const HERO_SNOWFLAKES = [
  { id: 1, left: "4%", size: 4, duration: 7.2, delay: 0.2, drift: 16 },
  { id: 2, left: "11%", size: 5.5, duration: 9.1, delay: 1.5, drift: -18 },
  { id: 3, left: "18%", size: 3.5, duration: 6.8, delay: 2.4, drift: 14 },
  { id: 4, left: "25%", size: 5, duration: 8.4, delay: 0.8, drift: -15 },
  { id: 5, left: "33%", size: 3, duration: 7.5, delay: 3.2, drift: 18 },
  { id: 6, left: "41%", size: 6, duration: 9.6, delay: 1.1, drift: -20 },
  { id: 7, left: "49%", size: 3.5, duration: 6.9, delay: 2.8, drift: 12 },
  { id: 8, left: "56%", size: 5, duration: 8.8, delay: 0.5, drift: -16 },
  { id: 9, left: "63%", size: 4, duration: 7.7, delay: 2.0, drift: 15 },
  { id: 10, left: "70%", size: 5.5, duration: 9.2, delay: 3.0, drift: -14 },
  { id: 11, left: "77%", size: 3.5, duration: 7.1, delay: 1.0, drift: 16 },
  { id: 12, left: "84%", size: 5, duration: 8.6, delay: 1.9, drift: -17 },
  { id: 13, left: "90%", size: 4, duration: 7.4, delay: 3.5, drift: 13 },
  { id: 14, left: "96%", size: 4.5, duration: 8.2, delay: 0.7, drift: -12 },
];

// ✨ উপরের আকাশের ঝিকমিকে তারা
const HERO_STARS = [
  { left: "14%", top: "14%", size: 2.5, delay: 0 },
  { left: "28%", top: "20%", size: 2, delay: 0.8 },
  { left: "45%", top: "12%", size: 3, delay: 1.4 },
  { left: "62%", top: "17%", size: 2, delay: 0.5 },
  { left: "76%", top: "11%", size: 2.5, delay: 1.7 },
  { left: "88%", top: "22%", size: 2, delay: 1.1 },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % heroItems.length);
    }, 4500);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleItemClick = (index: number) => {
    setActive(index);
    startTimer();
  };

  return (
    <section
      className={`relative min-h-[85vh] lg:h-screen w-full overflow-hidden transition-colors duration-700 ${heroItems[active].bgGradient}`}
    >
      {/* ❄️ হিরো উইন্টার ওয়ান্ডারল্যান্ড ব্যাকগ্রাউন্ড ও অবজেক্টস (pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-[1] select-none"
      >
        {/* ✨ আকাশের ঝিকমিকে তারা */}
        {HERO_STARS.map((star, idx) => (
          <motion.span
            key={idx}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.85, 1.3, 0.85] }}
            transition={{
              duration: 2.8,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-white shadow-[0_0_8px_#ffffff]"
          />
        ))}

        {/* 🌕 ডানদিকের উপরের আকাশে নরম পূর্ণিমার চাঁদ */}
        <div className="absolute top-20 sm:top-24 right-6 sm:right-14 h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-linear-to-br from-white via-amber-50 to-sky-100 opacity-35 shadow-[0_0_45px_rgba(255,255,255,0.45)]" />

        {/* ❄️ পুরো স্ক্রিনে ঝরে পড়া তুষারপাত */}
        {HERO_SNOWFLAKES.map((flake) => (
          <motion.span
            key={flake.id}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
            }}
            animate={{
              y: ["-5vh", "105vh"],
              x: [0, flake.drift, 0],
              opacity: [0, 0.85, 0.7, 0],
            }}
            transition={{
              duration: flake.duration,
              delay: flake.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]"
          />
        ))}

        {/* 🏔️🏡🌲⛄ নিচের সম্পূর্ণ উইন্টার ল্যান্ডস্কেপ (পাহাড় + কাঠের ঘর + পাইন বন + স্নোম্যান + বরফের জমিন) */}
        <div className="absolute inset-x-0 bottom-0 h-32 sm:h-44 w-full">
          {/* দূরের তুষার-ঢাকা পাহাড়ের সারি (৫টি ব্যাকগ্রাউন্ডের সাথেই মানানসই স্বচ্ছ সাদা) */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-full w-full"
          >
            {/* বামদিকের পাহাড় */}
            <polygon
              points="-20,160 180,35 410,160"
              fill="#ffffff"
              fillOpacity="0.08"
            />
            <polygon
              points="180,35 135,62 164,68 180,58 197,67 224,61"
              fill="#ffffff"
              fillOpacity="0.22"
            />

            {/* মাঝখানের দূরের পাহাড় */}
            <polygon
              points="340,160 580,45 830,160"
              fill="#ffffff"
              fillOpacity="0.06"
            />
            <polygon
              points="580,45 532,68 562,74 580,64 599,73 628,67"
              fill="#ffffff"
              fillOpacity="0.18"
            />

            {/* ডানদিকের পাহাড় */}
            <polygon
              points="980,160 1220,30 1460,160"
              fill="#ffffff"
              fillOpacity="0.08"
            />
            <polygon
              points="1220,30 1172,58 1203,64 1220,54 1238,63 1268,57"
              fill="#ffffff"
              fillOpacity="0.22"
            />
          </svg>

          {/* 🏡🌲⛄ বামপাশের উইন্টার ভিলেজ গ্রুপ (কাঠের কেবিন + ২টি পাইন গাছ + স্নোম্যান) */}
          <div className="hidden sm:flex items-end gap-2.5 absolute bottom-3 left-6 lg:left-12 opacity-90">
            {/* ছোট্ট পাইন গাছ */}
            <PineTreeObject className="w-9 h-12" />

            {/* উষ্ণ আলোকিত কাঠের কেবিন ঘর */}
            <CozyCabinObject className="w-16 h-14" />

            {/* বড় পাইন গাছ */}
            <PineTreeObject className="w-12 h-16" />

            {/* মাফলার পরা কিউট স্নোম্যান */}
            <SnowmanObject className="w-12 h-15" />
          </div>

          {/* 📱 মোবাইলের জন্য কমপ্যাক্ট বামপাশের অবজেক্ট (কেবিন + গাছ + স্নোম্যান) */}
          <div className="flex sm:hidden items-end gap-1 absolute bottom-2 left-2 opacity-85">
            <CozyCabinObject className="w-11 h-10" />
            <PineTreeObject className="w-8 h-11" />
            <SnowmanObject className="w-8 h-11" />
          </div>

          {/* 🌲 ডানপাশের প্রোডাক্ট বাটনের পেছনে সূক্ষ্ম পাইন গাছ */}
          <div className="hidden lg:flex items-end gap-2 absolute bottom-4 right-6 opacity-80">
            <PineTreeObject className="w-10 h-14" />
            <PineTreeObject className="w-8 h-11" />
          </div>

          {/* সামনের ঢেউখেলানো নরম বরফের জমিন (Foreground Snow Drift) */}
          <svg
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-5 sm:h-8 w-full"
          >
            <path
              d="M 0 24 Q 240 8, 480 26 T 960 20 T 1440 24 L 1440 48 L 0 48 Z"
              fill="#ffffff"
              fillOpacity="0.18"
            />
            <path
              d="M 0 30 Q 180 18, 380 32 T 780 26 T 1160 32 T 1440 26 L 1440 48 L 0 48 Z"
              fill="#ffffff"
              fillOpacity="0.32"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-auto lg:h-full w-full px-6 sm:px-10 lg:px-16 pt-25 pb-24 lg:py-0 gap-8 lg:gap-0">
        {/* ================= বাঁ দিকের টেক্সট (মোবাইলে উপরে) ================= */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4 lg:gap-5 w-full lg:w-[40%] text-white z-10">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-cyan-200 uppercase">
            Trusted Tech Partner · Madhyamgram, Kolkata
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase leading-tight">
            Fast Laptop Repair & <br className="hidden sm:inline" /> Smart Cyber
            Solutions
          </h1>
          <p className="garet text-xs sm:text-sm text-cyan-100/85 w-full sm:w-[90%] lg:w-[80%] leading-relaxed">
            From advanced laptop & PC hardware repairs to quick online forms,
            printing, and digital services in Netaji Nagar, Katakhal,
            Madhyamgram—get everything done under one roof with expert care.
          </p>

          {/* 🎯 Single Clean Button → Direct /book */}
          <div className="pt-2">
            <Link
              href="/book"
              className="group bg-white text-slate-900 font-bold px-6 sm:px-7 py-2.5 sm:py-3 rounded-full hover:bg-cyan-100 transition shadow-xl cursor-pointer text-sm sm:text-base inline-flex items-center gap-2 active:scale-95"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* ================= ডান দিকের হিরো ভিজ্যুয়াল (মোবাইলে নিচে) ================= */}
        <div className="relative w-full lg:w-[60%] h-64 sm:h-80 lg:h-full flex items-center justify-center">
          {/* পেছনের বড় টেক্সট */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-visible">
            <AnimatePresence>
              <motion.span
                aria-hidden="true"
                key={heroItems[active].id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 0.2, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -40, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-black text-white uppercase tracking-widest whitespace-nowrap leading-normal py-4"
              >
                {heroItems[active].bigText}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* মেইন ইমেজ কন্টেইনার */}
          <div className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 lg:w-112.5 lg:h-112.5 flex items-center justify-center">
            <AnimatePresence>
              <motion.div
                key={heroItems[active].id}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  x: 250,
                  y: 250,
                  rotate: -35,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.7,
                  x: 250,
                  y: -250,
                  rotate: 35,
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Image
                  src={heroItems[active].img}
                  alt={heroItems[active].name}
                  width={450}
                  height={450}
                  priority
                  className="w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] object-contain pointer-events-none"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ================= বটম ডট/বাটন ================= */}
      <div className="absolute bottom-5 lg:bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-12 z-20 flex items-center gap-2.5 sm:gap-3 bg-black/25 backdrop-blur-md p-1.5 sm:p-2 rounded-full border border-white/25 shadow-2xl">
        {heroItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleItemClick(index)}
            className={`w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 flex items-center justify-center rounded-full p-1.5 sm:p-2 cursor-pointer transition-all duration-300 border border-white/20 shadow-md ${item.btnClass} ${
              active === index
                ? "scale-110 lg:scale-125 ring-2 sm:ring-4 ring-white/90 shadow-[0_0_20px_rgba(255,255,255,0.6)] z-10 opacity-100"
                : "opacity-50 hover:opacity-100 hover:scale-105 lg:hover:scale-110"
            }`}
            title={item.name}
          >
            <Image
              src={item.img}
              alt={item.name}
              width={40}
              height={40}
              className="w-full h-full object-contain pointer-events-none drop-shadow"
            />
          </button>
        ))}
      </div>

      {/* প্রি-লোড ইমেজ */}
      <div className="hidden">
        {heroItems.map((item) => (
          <Image
            key={item.id}
            src={item.img}
            alt="preload"
            width={450}
            height={450}
            priority
          />
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
   🌲🏡⛄ হিরো উইন্টার অবজেক্ট ভিজ্যুয়ালসমূহ (Pure Lightweight SVG)
============================================================================ */

function PineTreeObject({ className = "w-10 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 76"
      className={`${className} overflow-visible drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]`}
    >
      <rect x="26" y="62" width="8" height="14" rx="1" fill="#451a03" />
      <polygon points="30,30 6,64 54,64" fill="#065f46" />
      <path d="M 30 30 L 18 46 Q 24 49 30 45 Q 36 49 42 46 Z" fill="#ffffff" />
      <polygon points="30,17 11,46 49,46" fill="#10b981" />
      <path d="M 30 17 L 20 32 Q 25 35 30 31 Q 35 35 40 32 Z" fill="#ffffff" />
      <polygon points="30,6 16,29 44,29" fill="#34d399" />
      <path
        d="M 30 6 L 23 18 Q 26.5 20 30 17.5 Q 33.5 20 37 18 Z"
        fill="#ffffff"
      />
      <circle cx="30" cy="5" r="2.2" fill="#fde047" />
    </svg>
  );
}

function CozyCabinObject({ className = "w-16 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 66 54"
      className={`${className} overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]`}
    >
      {/* চিমনি ও উড়ন্ত ধোঁয়া */}
      <rect x="42" y="4" width="7" height="14" fill="#451a03" />
      <motion.circle
        cx="45.5"
        cy="0"
        r="3"
        fill="#ffffff"
        animate={{
          y: [0, -14],
          x: [0, 6],
          opacity: [0.65, 0],
          scale: [0.8, 1.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
      />
      {/* কাঠের দেয়াল */}
      <rect
        x="12"
        y="24"
        width="44"
        height="26"
        fill="#78350f"
        stroke="#451a03"
        strokeWidth="1"
      />
      {/* বরফ-ঢাকা চাল */}
      <polygon points="6,26 34,6 62,26" fill="#991b1b" />
      <path
        d="M 6 26 L 34 6 L 62 26"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* উষ্ণ হলুদ জানলা */}
      <rect x="20" y="32" width="10" height="10" rx="1" fill="#fde047" />
      <line x1="25" y1="32" x2="25" y2="42" stroke="#78350f" strokeWidth="1" />
      <line x1="20" y1="37" x2="30" y2="37" stroke="#78350f" strokeWidth="1" />
      {/* দরজা */}
      <rect x="38" y="34" width="9" height="16" rx="1" fill="#451a03" />
    </svg>
  );
}

function SnowmanObject({ className = "w-12 h-15" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 76"
      className={`${className} overflow-visible drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]`}
    >
      <circle cx="32" cy="57" r="17" fill="#ffffff" />
      <circle cx="32" cy="52" r="1.6" fill="#0f172a" />
      <circle cx="32" cy="59" r="1.6" fill="#0f172a" />
      <motion.path
        d="M 16 50 L 6 42 M 48 50 L 58 42"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ rotate: [-3, 5, -3] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 50px" }}
      />
      <circle cx="32" cy="31" r="12" fill="#ffffff" />
      <circle cx="28" cy="28" r="1.4" fill="#0f172a" />
      <circle cx="36" cy="28" r="1.4" fill="#0f172a" />
      <polygon points="32,30 40,32 32,33.5" fill="#f97316" />
      {/* লাল মাফলার */}
      <rect x="21" y="40" width="22" height="5" rx="2.5" fill="#e11d48" />
      <motion.path
        d="M 36 44 L 41 58 L 35 59 L 32 45 Z"
        fill="#e11d48"
        animate={{ rotate: [-3, 5, -3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "36px 44px" }}
      />
      {/* টুপি */}
      <rect x="21" y="18" width="22" height="3.5" rx="1.75" fill="#0284c7" />
      <path d="M 24 18 L 25 8 C 25 6, 39 6, 39 8 L 40 18 Z" fill="#0f172a" />
      <circle cx="32" cy="5.5" r="2.8" fill="#ffffff" />
    </svg>
  );
}
