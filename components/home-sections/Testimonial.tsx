"use client";

import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Wallet,
  MessageCircle,
  MapPin,
  Sparkles,
  Clock,
  ShieldCheck,
} from "lucide-react";

const trustPillars = [
  {
    id: 1,
    tag: "ZERO ADVANCE",
    title: "Pay After Work is Done",
    subtitle: "No Upfront Payment Needed",
    desc: "Book any repair or online service from home without paying a single rupee first. Check everything at our counter, then pay.",
    icon: Wallet,
    accent: "text-[#cb784a]",
    badgeBg: "bg-[#cb784a]/10 text-[#cb784a] border-[#cb784a]/20",
    activeBorder: "border-[#cb784a]/40 shadow-[#cb784a]/10",
  },
  {
    id: 2,
    tag: "DIRECT CHAT",
    title: "Instant WhatsApp Desk",
    subtitle: "No Bots, Real Human Help",
    desc: "Skip long forms or account signups. Send your booking in one click and chat directly with our team on WhatsApp.",
    icon: MessageCircle,
    accent: "text-[#25D366]",
    badgeBg: "bg-[#25D366]/10 text-[#1ea851] border-[#25D366]/20",
    activeBorder: "border-[#25D366]/40 shadow-[#25D366]/10",
  },
  {
    id: 3,
    tag: "LOCAL STORE",
    title: "Physical Shop Assurance",
    subtitle: "Netaji Nagar, Katakhal, Madhyamgram",
    desc: "Simple booking, zero advance payment, and direct local support from our Katakhal, Madhyamgram desk.",
    icon: MapPin,
    accent: "text-cyan-600",
    badgeBg: "bg-cyan-500/10 text-cyan-700 border-cyan-500/20",
    activeBorder: "border-cyan-500/40 shadow-cyan-500/10",
  },
  {
    id: 4,
    tag: "ZERO WAITING",
    title: "Priority Counter Slot",
    subtitle: "Save Your Valuable Time",
    desc: "Online booking reserves your slot in advance so your urgent forms, printouts, and PC checkups start right away.",
    icon: Clock,
    accent: "text-[#cb784a]",
    badgeBg: "bg-[#cb784a]/10 text-[#cb784a] border-[#cb784a]/20",
    activeBorder: "border-[#cb784a]/40 shadow-[#cb784a]/10",
  },
  {
    id: 5,
    tag: "NO LOGIN NEEDED",
    title: "1-Click Hassle-Free Booking",
    subtitle: "No Password or App Required",
    desc: "We respect your time and privacy. No need to create an account or remember passwords—just pick your service and go.",
    icon: Sparkles,
    accent: "text-cyan-600",
    badgeBg: "bg-cyan-500/10 text-cyan-700 border-cyan-500/20",
    activeBorder: "border-cyan-500/40 shadow-cyan-500/10",
  },
  {
    id: 6,
    tag: "PEACE OF MIND",
    title: "Post-Service Support",
    subtitle: "Always Here When You Need Us",
    desc: "Need a quick follow-up or minor tweak after your visit? Walk back in or message us on WhatsApp anytime.",
    icon: ShieldCheck,
    accent: "text-[#cb784a]",
    badgeBg: "bg-[#cb784a]/10 text-[#cb784a] border-[#cb784a]/20",
    activeBorder: "border-[#cb784a]/40 shadow-[#cb784a]/10",
  },
];

export default function TestimonialSection() {
  const [start, setStart] = useState(0);
  const [active, setActive] = useState(0);
  const [cardsCount, setCardsCount] = useState(4);
  const total = trustPillars.length;

  useEffect(() => {
    const updateCardsCount = () => {
      if (window.innerWidth < 640) {
        setCardsCount(1);
      } else if (window.innerWidth < 1024) {
        setCardsCount(2);
      } else {
        setCardsCount(4);
      }
    };

    updateCardsCount();
    window.addEventListener("resize", updateCardsCount);
    return () => window.removeEventListener("resize", updateCardsCount);
  }, []);

  const slide = (dir: number) => {
    setStart((prev) => (prev + dir + total) % total);
    setActive(0);
  };

  const visibleCards = Array.from(
    { length: cardsCount },
    (_, i) => trustPillars[(start + i) % total],
  );

  const isMobile = cardsCount === 1;
  const isTablet = cardsCount === 2;

  return (
    <section
      id="why-trust-us"
      className="w-full bg-[#f8fafc] border-t border-slate-200/70 py-14 sm:py-16 md:py-20 px-4 sm:px-8 md:px-14 select-none transform-[translateZ(0)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* হেডার ও টপ নেভিগেশন */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="max-w-2xl text-center sm:text-left">
            <span className="inline-block text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-slate-600 bg-white border border-slate-200/80 px-3 py-1 rounded-full shadow-2xs mb-2.5 sm:mb-3">
              OUR PROMISE TO YOU
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-2">
              Why Customers Trust Us
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Simple booking, zero advance payment, and direct local support
              from our Katakhal, Madhyamgram desk.
            </p>
          </div>

          {/* ডেস্কটপ ও ট্যাবলেট কন্ট্রোল বাটন */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-xs hover:bg-slate-900 hover:text-white transition-colors active:scale-90 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              aria-label="Next slide"
              className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-xs hover:bg-slate-900 hover:text-white transition-colors active:scale-90 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* কার্ড কন্টেইনার */}
        <div className="relative">
          <div
            className={`${
              isMobile
                ? "min-h-68 flex"
                : isTablet
                  ? "h-80 grid grid-cols-2 gap-4"
                  : "h-88 flex gap-4 contain-paint"
            } py-1`}
          >
            {visibleCards.map((item, idx) => {
              const isExpanded = isMobile || isTablet || active === idx;
              const Icon = item.icon;

              return (
                <div
                  key={`${item.id}-${start}-${idx}`}
                  onMouseEnter={() => !isMobile && !isTablet && setActive(idx)}
                  onClick={() => !isMobile && !isTablet && setActive(idx)}
                  className={`relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer bg-white border p-5 sm:p-6 flex flex-col justify-between will-change-[flex-grow] transition-[flex-grow] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isMobile
                      ? "w-full border-slate-200/90 shadow-md"
                      : isTablet
                        ? "h-full border-slate-200/90 shadow-sm"
                        : isExpanded
                          ? `h-full flex-2 ${item.activeBorder} shadow-xl`
                          : "h-full flex-[1.35] min-w-0 border-slate-200/80 shadow-xs"
                  }`}
                >
                  {/* টপ আইকন ও ব্যাজ */}
                  <div className="flex items-center justify-between gap-2 pointer-events-none">
                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center shrink-0 ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border shrink-0 ${item.badgeBg}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* বটম টেক্সট কন্টেইনার (স্থির উইডথ যাতে অ্যানিমেশনের সময় লেখা না কাঁপে) */}
                  <div className="w-full lg:w-77.5 lg:min-w-77.5 mt-6 pointer-events-none">
                    <h3
                      className={`font-bold text-slate-900 tracking-tight leading-snug ${
                        isExpanded
                          ? "text-lg sm:text-xl"
                          : "text-base lg:text-lg line-clamp-2"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1 line-clamp-1">
                      {item.subtitle}
                    </p>

                    <div
                      className={`overflow-hidden transition-[max-height,opacity] duration-400 ease-out ${
                        isExpanded
                          ? "max-h-36 opacity-100 mt-3 pt-3 border-t border-slate-100"
                          : "max-h-0 opacity-0 mt-0 pt-0 border-transparent"
                      }`}
                    >
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* মোবাইল বটম নেভিগেশন (অ্যারো + ডট ইন্ডিকেটর) */}
          <div className="flex sm:hidden items-center justify-between mt-5 px-1">
            <div className="flex items-center gap-1.5">
              {trustPillars.map((pillar, i) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setStart(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
                    start === i
                      ? "w-6 bg-[#cb784a]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => slide(-1)}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-xs active:scale-90 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => slide(1)}
                aria-label="Next slide"
                className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-xs active:scale-90 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
