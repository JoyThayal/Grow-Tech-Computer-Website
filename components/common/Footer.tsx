"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Download,
  Copy,
  Check,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";

const services = [
  "SSD & RAM Upgrade",
  "Motherboard Diagnostics",
  "Thermal Paste & Service",
  "OS & Software Setup",
  "Online Portal & Cards",
  "Color Print & Photocopy",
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

// 🖼️ তোমার public ফোল্ডারে রাখা QR ছবির নাম এখানে দাও
const QR_IMAGE_PATH = "/images/qr-code.png";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  // 🌐 ব্রাউজার থেকে নিরাপদে আসল ওয়েবসাইট URL নেওয়া
  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://growtech-computer.vercel.app",
  );

  // 📋 ওয়েবসাইট লিংক কপি করার ফাংশন
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = siteUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer className="w-full bg-[#0a0b0e] text-neutral-400 border-t border-neutral-800/80 pt-10 sm:pt-14 md:pt-16 pb-8 sm:pb-10 px-4 sm:px-8 md:px-12 lg:px-16 font-sans selection:bg-cyan-500 selection:text-black">
      <div className="max-w-7xl mx-auto">
        {/* ================= CTA ব্যানার ================= */}
        <div className="bg-linear-to-r from-neutral-900 via-neutral-900/90 to-[#0e171b] border border-neutral-800 hover:border-cyan-500/30 transition-colors p-5 sm:p-7 md:p-9 rounded-3xl mb-10 sm:mb-14 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left flex flex-col items-center md:items-start max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold tracking-wide">
              <Zap className="w-3.5 h-3.5 shrink-0" /> FAST TECH SUPPORT & CYBER
              CARE
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
              Facing Hardware or Online Service Issues?
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm">
              Walk into our counter in Madhyamgram or connect via WhatsApp for
              immediate assistance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3 shrink-0">
            <a
              href="https://wa.me/918902709631"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
            >
              {/* WhatsApp Icon */}
              <svg
                className="w-4 h-4 fill-current shrink-0"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              href="tel:+918902709631"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold transition-all border border-neutral-700 hover:border-cyan-500/50 active:scale-95 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Call Us</span>
            </a>
          </div>
        </div>

        {/* ================= মূল কলাম গ্রিড ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 sm:pb-12 border-b border-neutral-800/80 w-full min-w-0">
          {/* ১. ব্র্যান্ড, সোশ্যাল আইকন ও Grow Tech Digital লিংক */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 text-left min-w-0">
            <Link
              href="/"
              className="text-2xl font-black text-white tracking-tight inline-block"
            >
              GROW{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]">
                TECH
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
                href="https://grow-tech.vercel.app/"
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
            <h4 className="text-xs sm:text-sm font-semibold uppercase text-white tracking-wider">
              Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {services.map((item, idx) => (
                <li
                  key={idx}
                  className="hover:text-cyan-400 transition-colors cursor-pointer truncate"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ৩. কোম্পানি লিংক */}
          <div className="lg:col-span-2 space-y-3 min-w-0">
            <h4 className="text-xs sm:text-sm font-semibold uppercase text-white tracking-wider">
              Company
            </h4>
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

          {/* ৪. ঠিকানা ও QR কোড শেয়ার কার্ড */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 min-w-0">
            <h4 className="text-xs sm:text-sm font-semibold uppercase text-white tracking-wider">
              Shop Address & Share
            </h4>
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
                  growtechofficials.support@gmail.com
                </span>
              </div>
            </div>

            {/* 📱 Responsive QR Code + Save & Copy Website Link Card */}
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
                    onClick={handleCopyLink}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800/90 px-2.5 py-1 text-[11px] font-semibold text-neutral-200 transition-all hover:border-neutral-600 hover:bg-neutral-800 active:scale-95 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-neutral-400 shrink-0" />
                        <span>Copy Link</span>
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
              href="/privacy"
              className="hover:text-cyan-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-cyan-400 transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-neutral-500">
              © {new Date().getFullYear()}{" "}
              <a
                href="https://grow-tech.vercel.app/"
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
