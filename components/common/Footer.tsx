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

// 🖼️ তোমার public ফোল্ডারে রাখা QR ছবির নাম
const QR_IMAGE_PATH = "/images/qr-code.png";

export default function Footer() {
  const [sharedStatus, setSharedStatus] = useState<"idle" | "copied">("idle");

  // 🌐 ব্রাউজার থেকে নিরাপদে আসল ওয়েবসাইট URL নেওয়া
  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://computersolutions.thegrowtech.in",
  );

  // 📤 QR ছবির ক্যাপশনে লেখা ও লিংকসহ WhatsApp-এ শেয়ার করার ফাংশন
  const handleShareWithQR = async () => {
    const shareTitle = "Grow Tech Computer Solutions";
    const shareText = `🖥️ *Grow Tech Computer Solutions*\nSales, Repairing & Cyber Cafe in Madhyamgram, Kolkata.\n\n🔗 Visit Website: ${siteUrl}`;

    // পিসির Windows Share মেনু টেক্সট কেটে দিলেও ব্যাকগ্রাউন্ডে ক্যাপশনটা কপি হয়ে থাকবে
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }

    try {
      // ১. ছবিটিকে Canvas-এ এঁকে ১০০% খাঁটি image/png ফাইল তৈরি করা
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = QR_IMAGE_PATH;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || 512;
      canvas.height = img.naturalHeight || 512;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        // স্বচ্ছ ব্যাকগ্রাউন্ড থাকলে সাদা করে দেওয়া যাতে WhatsApp ডার্ক মোডেও QR ভালোভাবে স্ক্যান হয়
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }

      const blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

      if (blob) {
        const qrFile = new File([blob], "growtech-computer-qr.png", {
          type: "image/png",
        });

        // ২. মোবাইলে 'files' ও 'text' দিলে WhatsApp লেখাটিকে ছবির Caption বানিয়ে দেয়
        if (
          typeof navigator !== "undefined" &&
          navigator.canShare &&
          navigator.canShare({ files: [qrFile] })
        ) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            files: [qrFile],
          });
          return;
        }
      }

      // ৩. ফাইল শেয়ার সাপোর্ট না করলে শুধু টেক্সট ও লিংক শেয়ার করবে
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

    // ৪. একদম পুরনো ব্রাউজারের জন্য ব্যাকআপ কপি ও বাটন ফিডব্যাক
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
              service hub. High-speed SSD upgrades, form filling, and dedicated
              client care.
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

          {/* ৪. ঠিকানা ও QR কোড শেয়ার কার্ড */}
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

            {/* 📱 Responsive QR Code + Save & Share with QR Card */}
            <div className="pt-1 flex items-center gap-3.5 rounded-2xl border border-neutral-800/90 bg-neutral-900/80 p-3 w-full max-w-sm">
              <div className="relative h-16 w-16 sm:h-18 sm:w-18 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 shadow-md">
                <Image
                  src={QR_IMAGE_PATH}
                  alt="Grow Tech Computer QR Code"
                  fill
                  className="object-contain p-1"
                  sizes="(max-width: 640px) 64px, 72px"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <p className="text-xs font-semibold text-neutral-200">
                    Scan or Share Website
                  </p>
                  <p className="truncate font-mono text-[10px] sm:text-[11px] text-neutral-400 mt-0.5">
                    {siteUrl.replace(/^https?:\/\//, "")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={QR_IMAGE_PATH}
                    download="qr-code.png"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 transition-all hover:bg-cyan-500/20 active:scale-95 cursor-pointer"
                  >
                    <Download className="h-3 w-3 shrink-0" />
                    <span>Save QR</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleShareWithQR}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 active:scale-95 cursor-pointer"
                  >
                    {sharedStatus === "copied" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                        <span>Link Copied!</span>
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

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs">
            <Link
              href="/repair"
              className="hover:text-cyan-400 transition-colors"
            >
              Repair Rates
            </Link>
            <Link
              href="/cyber-cafe"
              className="hover:text-cyan-400 transition-colors"
            >
              Cyber Services
            </Link>
            <Link
              href="/contact"
              className="hover:text-cyan-400 transition-colors"
            >
              Contact Us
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
  );
}
