"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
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

// 🖼️ তোমার public/images ফোল্ডারে রাখা ছবির নাম
const QR_IMAGE_PATH = "/images/img-qr-code.png";

export default function Footer() {
  const [sharedStatus, setSharedStatus] = useState<"idle" | "copied">("idle");
  const [isCardOpen, setIsCardOpen] = useState(false);

  // 🌐 ব্রাউজার থেকে নিরাপদে আসল ওয়েবসাইট URL নেওয়া
  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://computersolutions.thegrowtech.in",
  );

  // 📤 Digital Info Card ছবির ক্যাপশনে লেখা ও লিংকসহ WhatsApp-এ শেয়ার করার ফাংশন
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
      <footer className="w-full bg-[#0a0b0e] text-neutral-400 border-t border-neutral-800/80 pt-10 sm:pt-14 md:pt-16 pb-8 sm:pb-10 px-4 sm:px-8 md:px-12 lg:px-16 font-sans selection:bg-cyan-500 selection:text-black">
        <div className="max-w-7xl mx-auto">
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
              <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-neutral-400">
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
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/15 border border-cyan-500/25 px-3 py-1.5 rounded-lg transition-all"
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
                      className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-neutral-800/80 transition-all shrink-0"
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
                      className="hover:text-cyan-400 transition-colors block truncate"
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
                      className="hover:text-cyan-400 transition-colors block truncate"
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

              {/* 📱 Digital Info Card (ক্লিক করলে বড় হবে) */}
              <div className="pt-1 flex items-center gap-3.5 rounded-2xl border border-neutral-800/90 bg-neutral-900/80 p-3 w-full max-w-md">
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
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500 text-center md:text-left">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[11px] sm:text-xs text-neutral-400">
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
              <span className="text-neutral-500">
                © {new Date().getFullYear()}{" "}
                <a
                  href="https://digitalsolutions.thegrowtech.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-cyan-400 font-medium underline-offset-4 hover:underline transition-colors"
                >
                  Grow Tech Digital Solutions
                </a>{" "}
                · ❤️ Kolkata, India
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* 🔍 ক্লিক করলে পুরো স্ক্রিনে Digital Info Card বড় হয়ে দেখানোর মডাল */}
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
