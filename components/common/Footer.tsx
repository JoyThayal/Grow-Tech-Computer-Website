"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  Download,
  Share2,
  Check,
  ZoomIn,
  X,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";

const services = [
  { label: "SSD & RAM Upgrade", href: "/repair" },
  { label: "Motherboard Diagnostics", href: "/repair" },
  { label: "Thermal Paste & Service", href: "/repair" },
  { label: "OS & Software Setup", href: "/repair" },
  { label: "Online Portal & Cards", href: "/cyber-cafe" },
  { label: "Color Print & Photocopy", href: "/cyber-cafe" },
];

const companyLinks = [
  { label: "Services", href: "#services" },
  { label: "Price Rates", href: "#rates" },
  { label: "Why Us", href: "#why-us" },
  { label: "Why Trust Us", href: "#why-trust-us" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1Ek6wVctdw/",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/growtech_computer_solutions?lqvp=dWN4NHdrYnYwMXJ4",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@growtechcomputersolutions?si=NmCJeX5IAvAdSJYA",
    icon: FaYoutube,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/grow-tech/?viewAsMember=true",
    icon: FaLinkedinIn,
  },
];

const emptySubscribe = () => () => {};

const QR_IMAGE_PATH = "/images/img-qr-code.png";

// ❄️ ফুটারের জন্য হাইড্রেশন-সেফ তুষারকণা ডেটা
const FOOTER_SNOWFLAKES = [
  { id: 1, left: "4%", size: 3.5, duration: 6.5, delay: 0.2, drift: 12 },
  { id: 2, left: "11%", size: 5, duration: 8.2, delay: 1.5, drift: -14 },
  { id: 3, left: "18%", size: 3, duration: 6.0, delay: 2.3, drift: 10 },
  { id: 4, left: "26%", size: 4.5, duration: 7.4, delay: 0.8, drift: -11 },
  { id: 5, left: "34%", size: 3, duration: 6.8, delay: 3.1, drift: 14 },
  { id: 6, left: "42%", size: 5.5, duration: 8.6, delay: 1.2, drift: -15 },
  { id: 7, left: "50%", size: 3, duration: 5.9, delay: 2.7, drift: 9 },
  { id: 8, left: "58%", size: 4.5, duration: 7.6, delay: 0.5, drift: -12 },
  { id: 9, left: "66%", size: 4, duration: 6.9, delay: 2.0, drift: 13 },
  { id: 10, left: "74%", size: 5, duration: 8.1, delay: 2.9, drift: -10 },
  { id: 11, left: "82%", size: 3.5, duration: 6.3, delay: 1.0, drift: 11 },
  { id: 12, left: "89%", size: 4.5, duration: 7.8, delay: 1.8, drift: -13 },
  { id: 13, left: "95%", size: 3, duration: 6.4, delay: 3.4, drift: 8 },
];

// ✨ রাতের আকাশের ঝিকমিকে তারা
const NIGHT_STARS = [
  { left: "12%", top: "10%", size: 2, delay: 0 },
  { left: "27%", top: "16%", size: 2.5, delay: 0.7 },
  { left: "43%", top: "8%", size: 1.8, delay: 1.3 },
  { left: "57%", top: "14%", size: 2.5, delay: 0.4 },
  { left: "71%", top: "9%", size: 2, delay: 1.6 },
  { left: "83%", top: "18%", size: 1.8, delay: 0.9 },
  { left: "93%", top: "11%", size: 2.2, delay: 1.2 },
];

export default function Footer() {
  const [sharedStatus, setSharedStatus] = useState<"idle" | "copied">("idle");
  const [isCardOpen, setIsCardOpen] = useState(false);

  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://computersolutions.thegrowtech.in",
  );

  const handleShareWithCard = async () => {
    const shareTitle = "Grow Tech Computer Solutions";
    const shareText = `🖥️ *Grow Tech Computer Solutions*\nSales, Repairing & Cyber Cafe in Madhyamgram, Kolkata.\n\n🔗 Visit Website: ${siteUrl}`;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }

    try {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = QR_IMAGE_PATH;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || 720;
      canvas.height = img.naturalHeight || 1080;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }

      const blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

      if (blob) {
        const cardFile = new File([blob], "growtech-computer-info-card.png", {
          type: "image/png",
        });

        if (
          typeof navigator !== "undefined" &&
          navigator.canShare &&
          navigator.canShare({ files: [cardFile] })
        ) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            files: [cardFile],
          });
          return;
        }
      }

      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: siteUrl,
        });
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setSharedStatus("copied");
      setTimeout(() => setSharedStatus("idle"), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = siteUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setSharedStatus("copied");
      setTimeout(() => setSharedStatus("idle"), 2000);
    }
  };

  return (
    <>
      <footer className="relative w-full bg-[#0a0b0e] text-neutral-400 border-t border-cyan-200/20 pt-12 sm:pt-14 md:pt-16 pb-32 sm:pb-28 px-4 sm:px-8 md:px-12 lg:px-16 font-sans selection:bg-cyan-500 selection:text-black overflow-hidden">
        {/* 🎅❄️ উইন্টার ওয়ান্ডারল্যান্ড সিনারি ব্যাকগ্রাউন্ড */}
        <ComputerFooterWinterScenery />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* ================= মূল কলাম গ্রিড ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 sm:pb-12 border-b border-neutral-800/80 w-full min-w-0">
            {/* ১. ব্র্যান্ড, সোশ্যাল আইকন ও Grow Tech Digital লিংক */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4 text-left min-w-0">
              <Link href="/" className="inline-flex flex-col group">
                <span className="text-2xl font-black text-white tracking-tight leading-none">
                  GROW{" "}
                  <span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]">
                    TECH
                  </span>
                </span>
                <span className="text-[10px] font-mono font-semibold tracking-[0.26em] text-neutral-400 group-hover:text-cyan-400/90 transition-colors uppercase mt-1.5">
                  COMPUTER SOLUTIONS
                </span>
              </Link>
              <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-neutral-300">
                Your dependable hardware diagnosis clinic and complete cyber
                service hub. High-speed SSD upgrades, form filling, and
                dedicated client care.
              </p>

              {/* Grow Tech Digital Solutions ক্রস-লিংক */}
              <div>
                <a
                  href="https://digitalsolutions.thegrowtech.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/15 border border-cyan-500/25 px-3 py-1.5 rounded-lg backdrop-blur-xs transition-all"
                >
                  <span>
                    Need Web or App Development? Visit Grow Tech Digital
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </a>
              </div>

              <div className="flex gap-2.5 pt-1">
                {socials.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={idx}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="w-9 h-9 rounded-lg bg-neutral-900/90 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-neutral-800/80 transition-all shrink-0"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* ২. সার্ভিসেস */}
            <div className="lg:col-span-2 space-y-3 min-w-0">
              <h3 className="text-xs sm:text-sm font-semibold uppercase text-white tracking-wider">
                Services
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {services.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.href}
                      className="text-neutral-300 hover:text-cyan-400 transition-colors block truncate"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ৩. কোম্পানি লিংক */}
            <div className="lg:col-span-2 space-y-3 min-w-0">
              <h3 className="text-xs sm:text-sm font-semibold uppercase text-white tracking-wider">
                Company
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {companyLinks.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.href}
                      className="text-neutral-300 hover:text-cyan-400 transition-colors block truncate"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ৪. ঠিকানা ও Digital Info Card */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4 min-w-0">
              <h3 className="text-xs sm:text-sm font-semibold uppercase text-white tracking-wider">
                Shop Address & Share
              </h3>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="leading-snug text-neutral-300 wrap-break-word">
                    Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132, India
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-neutral-300">
                    Mon - Sun: 10:00 AM - 10:00 PM
                  </span>
                </div>
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-neutral-300 break-all text-[11px] sm:text-xs">
                    support@thegrowtech.in
                  </span>
                </div>
              </div>

              {/* 📱 Digital Info Card */}
              <div className="pt-1 flex items-center gap-3.5 rounded-2xl border border-neutral-800/90 bg-neutral-900/90 backdrop-blur-md p-3 w-full max-w-md shadow-xl">
                <button
                  type="button"
                  onClick={() => setIsCardOpen(true)}
                  title="Tap to enlarge Digital Info Card"
                  className="group relative h-32 w-22 sm:h-36 sm:w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-950 shadow-md border border-white/15 cursor-pointer"
                >
                  <Image
                    src={QR_IMAGE_PATH}
                    alt="Grow Tech Computer Digital Info Card"
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 88px, 96px"
                  />
                  <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-md bg-neutral-950/85 text-cyan-300 opacity-90 group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-200">
                      Digital Info Card
                    </p>
                    <p className="text-[11px] text-neutral-400 leading-snug mt-0.5">
                      Tap the card to view all services & scan QR code
                    </p>
                    <p className="truncate font-mono text-[10px] sm:text-[11px] text-cyan-400/90 mt-1">
                      {siteUrl.replace(/^https?:\/\//, "")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <a
                      href={QR_IMAGE_PATH}
                      download="growtech-computer-info-card.png"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 transition-all hover:bg-cyan-500/20 active:scale-95 cursor-pointer"
                    >
                      <Download className="h-3 w-3 shrink-0" />
                      <span>Save Card</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleShareWithCard}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 active:scale-95 cursor-pointer"
                    >
                      {sharedStatus === "copied" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3 w-3 shrink-0" />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= ফুটার বটম ================= */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400 text-center md:text-left">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[11px] sm:text-xs text-neutral-300">
                100% Genuine Components & Complete Data Privacy
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs">
              <Link
                href="/contact"
                className="hover:text-cyan-400 transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/privacy-policy"
                className="hover:text-cyan-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-cyan-400 transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <span className="text-neutral-400">
                © {new Date().getFullYear()}{" "}
                <a
                  href="https://digitalsolutions.thegrowtech.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 hover:text-cyan-400 font-medium underline-offset-4 hover:underline transition-colors"
                >
                  Grow Tech Digital Solutions
                </a>{" "}
                · ❤️ Kolkata, India
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* 🔍 ক্লিক করলে পুরো স্ক্রিনে Digital Info Card বড় হয়ে দেখানোর মডাল */}
      {isCardOpen && (
        <div
          onClick={() => setIsCardOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl border border-neutral-800 bg-neutral-900 p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsCardOpen(false)}
              aria-label="Close Digital Info Card"
              className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 border border-neutral-700 text-white hover:bg-cyan-500 hover:text-black transition cursor-pointer shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-neutral-950">
              <Image
                src={QR_IMAGE_PATH}
                alt="Grow Tech Computer Solutions Info Card"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 90vw, 384px"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <a
                href={QR_IMAGE_PATH}
                download="growtech-computer-info-card.png"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-2 text-xs font-bold text-black hover:bg-cyan-300 transition"
              >
                <Download className="h-4 w-4" />
                <span>Save Card</span>
              </a>
              <button
                type="button"
                onClick={handleShareWithCard}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
                <span>Share on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================================================================
   🎅❄️ ফুটারের উইন্টার ওয়ান্ডারল্যান্ড সিনারি (ফোন ও ডেস্কটপ—দুই স্ক্রিনেই প্রপোরশনাল)
============================================================================ */
function ComputerFooterWinterScenery() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* ওপরের ফ্রস্ট বর্ডার ও নরম আকাশের আভা */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/45 to-transparent" />
      <div className="absolute -top-16 left-1/3 h-40 w-96 rounded-full bg-violet-500/10 blur-3xl" />

      {/* ✨ ঝিকমিকে রাতের তারা */}
      {NIGHT_STARS.map((star, idx) => (
        <motion.span
          key={idx}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{
            duration: 2.8,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-cyan-100 shadow-[0_0_6px_#bae6fd]"
        />
      ))}

      {/* 🌕 ডানদিকের আকাশে পূর্ণিমার চাঁদ */}
      <div className="absolute top-6 right-5 sm:right-14 h-10 w-10 sm:h-14 sm:w-14 rounded-full bg-linear-to-br from-amber-100 via-yellow-50 to-sky-200 opacity-80 shadow-[0_0_32px_rgba(254,240,138,0.3)]">
        <div className="absolute top-2.5 left-3 h-2 w-2 rounded-full bg-amber-200/40" />
        <div className="absolute bottom-3 right-3.5 h-2.5 w-2.5 rounded-full bg-amber-200/30" />
      </div>

      {/* 🎅🦌 আকাশ দিয়ে উড়ে যাওয়া সান্তা ক্লজ ও রেইনডিয়ার স্লেজ */}
      <motion.div
        initial={{ x: "-200px", y: 12 }}
        animate={{
          x: ["-200px", "115vw"],
          y: [14, -6, 10, -8, 10],
        }}
        transition={{
          x: { duration: 14, repeat: Infinity, ease: "linear" },
          y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-5 sm:top-7 left-0 w-36 sm:w-52 h-12 sm:h-18 opacity-90"
      >
        <SantaSleighSVG />
      </motion.div>

      {/* ❄️ পুরো ফুটার জুড়ে ঝরে পড়া তুষারপাত */}
      {FOOTER_SNOWFLAKES.map((flake) => (
        <motion.span
          key={flake.id}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
          }}
          animate={{
            y: ["-10%", "105%"],
            x: [0, flake.drift, 0],
            opacity: [0, 0.85, 0.65, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(186,230,253,0.9)]"
        />
      ))}

      {/* 🏔️ নিচের সম্পূর্ণ উইন্টার ল্যান্ডস্কেপ (মোবাইল + ডেস্কটপ আলাদা অনুপাতে) */}
      <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 w-full">
        <FooterWinterLandscapeSVG />
      </div>
    </div>
  );
}

function SantaSleighSVG() {
  return (
    <svg
      viewBox="0 0 240 80"
      className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
    >
      <defs>
        <linearGradient id="compSleighRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f43f5e" />
          <stop offset="55%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id="compGoldRunner" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>

      <motion.path
        d="M 4 54 Q 25 48, 42 54"
        fill="none"
        stroke="#fde047"
        strokeWidth="2"
        strokeDasharray="3 4"
        strokeLinecap="round"
        animate={{ opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <circle cx="14" cy="48" r="1.5" fill="#fde047" />
      <circle cx="26" cy="57" r="1.2" fill="#38bdf8" />
      <circle cx="8" cy="56" r="1.2" fill="#ffffff" />

      <g transform="translate(36, 22)">
        <circle cx="18" cy="24" r="9" fill="#059669" />
        <rect x="13" y="13" width="7" height="7" rx="1" fill="#f59e0b" />

        <circle cx="32" cy="22" r="8" fill="#e11d48" />
        <circle cx="33" cy="13" r="4.5" fill="#fed7aa" />
        <path d="M 30 14 Q 35 21, 38 14 Z" fill="#ffffff" />
        <path d="M 28 11 L 34 4 L 38 11 Z" fill="#e11d48" />
        <circle cx="34" cy="4" r="1.8" fill="#ffffff" />

        <path
          d="M 6 24 L 46 24 C 52 24, 54 36, 44 38 L 10 38 C 4 38, 4 28, 6 24 Z"
          fill="url(#compSleighRed)"
          stroke="#fde047"
          strokeWidth="1"
        />
        <path
          d="M 2 43 L 50 43 C 56 43, 58 37, 54 35"
          fill="none"
          stroke="url(#compGoldRunner)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="38"
          x2="16"
          y2="43"
          stroke="#eab308"
          strokeWidth="2"
        />
        <line
          x1="38"
          y1="38"
          x2="38"
          y2="43"
          stroke="#eab308"
          strokeWidth="2"
        />
      </g>

      <path
        d="M 84 46 Q 115 52, 145 42"
        fill="none"
        stroke="#fde047"
        strokeWidth="1"
        opacity="0.75"
      />
      <path
        d="M 84 46 Q 140 54, 192 40"
        fill="none"
        stroke="#fde047"
        strokeWidth="1"
        opacity="0.75"
      />

      <g transform="translate(132, 24)">
        <ReindeerBody isRudolph={false} />
      </g>
      <g transform="translate(180, 20)">
        <ReindeerBody isRudolph={true} />
      </g>
    </svg>
  );
}

function ReindeerBody({ isRudolph }: { isRudolph: boolean }) {
  return (
    <motion.g
      animate={{ y: [-1.5, 2, -1.5] }}
      transition={{
        duration: 1.4,
        delay: isRudolph ? 0.25 : 0,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <line
        x1="10"
        y1="24"
        x2="4"
        y2="34"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="24"
        x2="11"
        y2="35"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="26"
        y1="24"
        x2="33"
        y2="33"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="29"
        y1="24"
        x2="36"
        y2="31"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <ellipse cx="19" cy="20" rx="12" ry="5.5" fill="#92400e" />
      <path d="M 27 18 L 32 9 L 37 11 L 31 21 Z" fill="#92400e" />
      <ellipse cx="36" cy="10" rx="5.5" ry="3.5" fill="#b45309" />

      <path
        d="M 33 7 L 31 1 M 31 4 L 28 3 M 35 7 L 36 1 M 36 4 L 39 3"
        fill="none"
        stroke="#fde68a"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {isRudolph ? (
        <motion.circle
          cx="41.5"
          cy="10"
          r="2.2"
          fill="#ef4444"
          animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.35, 0.9] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
      ) : (
        <circle cx="41.2" cy="10" r="1.4" fill="#1e293b" />
      )}
    </motion.g>
  );
}

function FooterWinterLandscapeSVG() {
  return (
    <>
      {/* 📱 ১. মোবাইল ফোনের জন্য প্রপোরশনাল ৪২০px উইন্টার সিনারি */}
      <svg
        viewBox="0 0 420 120"
        preserveAspectRatio="xMidYMax slice"
        className="block md:hidden w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="compMobMtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0a0b0e" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="compMobSnowBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="compMobSnowFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#bae6fd" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <polygon points="-10,110 85,35 190,110" fill="url(#compMobMtn)" />
        <polygon
          points="85,35 64,52 78,56 85,49 93,55 106,51"
          fill="#e0f2fe"
          opacity="0.4"
        />

        <polygon points="220,110 330,30 435,110" fill="url(#compMobMtn)" />
        <polygon
          points="330,30 307,48 322,53 330,45 339,52 353,47"
          fill="#e0f2fe"
          opacity="0.4"
        />

        <path
          d="M 0 86 Q 105 68, 210 88 T 420 84 L 420 120 L 0 120 Z"
          fill="url(#compMobSnowBack)"
        />

        {/* কাঠের কেবিন ঘর */}
        <g transform="translate(24, 48) scale(0.85)">
          <rect x="38" y="2" width="7" height="14" fill="#451a03" />
          <motion.circle
            cx="41.5"
            cy="-3"
            r="3"
            fill="#e2e8f0"
            animate={{
              y: [0, -12],
              x: [0, 5],
              opacity: [0.65, 0],
              scale: [0.8, 1.5],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
          />
          <rect
            x="10"
            y="22"
            width="44"
            height="26"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="1"
          />
          <polygon points="4,24 32,4 60,24" fill="#991b1b" />
          <path
            d="M 4 24 L 32 4 L 60 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="18" y="30" width="10" height="10" rx="1" fill="#fde047" />
          <line
            x1="23"
            y1="30"
            x2="23"
            y2="40"
            stroke="#78350f"
            strokeWidth="1"
          />
          <line
            x1="18"
            y1="35"
            x2="28"
            y2="35"
            stroke="#78350f"
            strokeWidth="1"
          />
          <rect x="36" y="32" width="9" height="16" rx="1" fill="#451a03" />
        </g>

        {/* পাইন গাছ */}
        {[90, 310, 376].map((xPos, idx) => (
          <g
            key={idx}
            transform={`translate(${xPos}, ${idx === 1 ? 48 : 54}) scale(${idx === 1 ? 0.85 : 0.72})`}
          >
            <rect x="22" y="48" width="6" height="12" fill="#451a03" />
            <polygon points="25,22 4,50 46,50" fill="#065f46" />
            <path
              d="M 25 22 L 15 35 Q 20 38 25 34 Q 30 38 35 35 Z"
              fill="#ffffff"
            />
            <polygon points="25,10 9,34 41,34" fill="#10b981" />
            <path
              d="M 25 10 L 17 22 Q 21 24 25 21 Q 29 24 33 22 Z"
              fill="#ffffff"
            />
          </g>
        ))}

        {/* স্নোম্যান */}
        <g transform="translate(342, 50) scale(0.82)">
          <circle cx="24" cy="44" r="14" fill="#ffffff" />
          <circle cx="24" cy="23" r="10" fill="#ffffff" />
          <polygon points="24,22 31,24 24,25.5" fill="#f97316" />
          <circle cx="21" cy="20" r="1.3" fill="#0f172a" />
          <circle cx="27" cy="20" r="1.3" fill="#0f172a" />
          <rect x="15" y="30" width="18" height="4.5" rx="2" fill="#e11d48" />
          <path d="M 27 33 L 31 45 L 26 46 L 24 34 Z" fill="#e11d48" />
          <rect x="15" y="12" width="18" height="3" rx="1.5" fill="#0284c7" />
          <rect x="18" y="4" width="12" height="8" rx="1.5" fill="#0f172a" />
        </g>

        <path
          d="M 0 96 Q 95 85, 195 97 T 420 92 L 420 120 L 0 120 Z"
          fill="url(#compMobSnowFront)"
        />
      </svg>

      {/* 💻 ২. ট্যাবলেট ও ডেস্কটপের জন্য ১৪৪০px ওয়াইড উইন্টার সিনারি */}
      <svg
        viewBox="0 0 1440 130"
        preserveAspectRatio="none"
        className="hidden md:block w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="compMtnBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0a0b0e" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="compSnowBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="compSnowFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        <polygon points="0,115 160,35 340,115" fill="url(#compMtnBack)" />
        <polygon
          points="160,35 122,54 148,59 160,51 174,58 198,53"
          fill="#e0f2fe"
          opacity="0.35"
        />

        <polygon points="260,115 470,25 690,115" fill="url(#compMtnBack)" />
        <polygon
          points="470,25 422,46 452,52 470,43 490,51 518,45"
          fill="#e0f2fe"
          opacity="0.35"
        />

        <polygon points="940,115 1150,30 1370,115" fill="url(#compMtnBack)" />
        <polygon
          points="1150,30 1106,49 1134,55 1150,47 1168,54 1194,48"
          fill="#e0f2fe"
          opacity="0.35"
        />

        <path
          d="M 0 92 Q 240 68, 480 94 T 960 88 T 1440 94 L 1440 130 L 0 130 Z"
          fill="url(#compSnowBack)"
        />

        <g transform="translate(145, 56)">
          <rect x="38" y="2" width="7" height="14" fill="#451a03" />
          <motion.circle
            cx="41.5"
            cy="-3"
            r="3"
            fill="#e2e8f0"
            animate={{
              y: [0, -14],
              x: [0, 6],
              opacity: [0.6, 0],
              scale: [0.8, 1.6],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
          />
          <rect
            x="10"
            y="22"
            width="44"
            height="26"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="1"
          />
          <polygon points="4,24 32,4 60,24" fill="#991b1b" />
          <path
            d="M 4 24 L 32 4 L 60 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="18" y="30" width="10" height="10" rx="1" fill="#fde047" />
          <line
            x1="23"
            y1="30"
            x2="23"
            y2="40"
            stroke="#78350f"
            strokeWidth="1"
          />
          <line
            x1="18"
            y1="35"
            x2="28"
            y2="35"
            stroke="#78350f"
            strokeWidth="1"
          />
          <rect x="36" y="32" width="9" height="16" rx="1" fill="#451a03" />
        </g>

        {[75, 235, 1210, 1345].map((xPos, idx) => (
          <g
            key={idx}
            transform={`translate(${xPos}, ${idx % 2 === 0 ? 52 : 58}) scale(${idx % 2 === 0 ? 0.9 : 0.78})`}
          >
            <rect x="22" y="48" width="6" height="12" fill="#451a03" />
            <polygon points="25,22 4,50 46,50" fill="#065f46" />
            <path
              d="M 25 22 L 15 35 Q 20 38 25 34 Q 30 38 35 35 Z"
              fill="#ffffff"
            />
            <polygon points="25,10 9,34 41,34" fill="#10b981" />
            <path
              d="M 25 10 L 17 22 Q 21 24 25 21 Q 29 24 33 22 Z"
              fill="#ffffff"
            />
          </g>
        ))}

        <g transform="translate(1275, 58) scale(0.85)">
          <circle cx="24" cy="44" r="14" fill="#ffffff" />
          <circle cx="24" cy="23" r="10" fill="#ffffff" />
          <polygon points="24,22 31,24 24,25.5" fill="#f97316" />
          <circle cx="21" cy="20" r="1.3" fill="#0f172a" />
          <circle cx="27" cy="20" r="1.3" fill="#0f172a" />
          <rect x="15" y="30" width="18" height="4.5" rx="2" fill="#e11d48" />
          <path d="M 27 33 L 31 45 L 26 46 L 24 34 Z" fill="#e11d48" />
          <rect x="15" y="12" width="18" height="3" rx="1.5" fill="#0284c7" />
          <rect x="18" y="4" width="12" height="8" rx="1.5" fill="#0f172a" />
        </g>

        <path
          d="M 0 105 Q 180 92, 360 106 T 720 102 T 1080 108 T 1440 100 L 1440 130 L 0 130 Z"
          fill="url(#compSnowFront)"
        />
      </svg>
    </>
  );
}
