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

  return (
    <section
      id="why-trust-us"
      className="w-full bg-[#f8fafc] border-t border-slate-200/70 py-16 md:py-20 px-5 sm:px-8 md:px-14 select-none transform-[translateZ(0)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* হেডার (উপরের সেকশনগুলোর সাথে একদম ম্যাচিং) */}
        <div className="max-w-2xl mb-8 md:mb-10 text-center sm:text-left">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-slate-600 bg-white border border-slate-200/80 px-3 py-1 rounded-full shadow-2xs mb-3">
            OUR PROMISE TO YOU
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-2 md:mb-3">
            Why Customers Trust Us
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            Simple booking, zero advance payment, and direct local support from
            our Kasemi, Madhyamgram desk.
          </p>
        </div>

        <div className="relative">
          {/* স্ক্রল বাটন */}
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous slide"
            className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-md hover:bg-slate-900 hover:text-white transition-all active:scale-90 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next slide"
            className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-md hover:bg-slate-900 hover:text-white transition-all active:scale-90 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* কার্ডের ফ্রেম (ক্লিন হোয়াইট-গ্লাস প্রিমিয়াম থিম) */}
          <div className="h-80 sm:h-84 md:h-88 flex gap-3 sm:gap-4 overflow-hidden py-2 contain-paint">
            {visibleCards.map((item, idx) => {
              const isExpanded = active === idx;
              const Icon = item.icon;
              return (
                <div
                  key={`${item.id}-${start}-${idx}`}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  className={`relative h-full rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer bg-white border transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-[flex-grow] ${
                    cardsCount === 1
                      ? "flex-1 w-full border-slate-200 shadow-md"
                      : isExpanded
                        ? `flex-2 ${item.activeBorder} shadow-xl`
                        : "flex-[1.4] min-w-35 sm:min-w-45 border-slate-200/80 shadow-xs"
                  }`}
                >
                  {/* টপ আইকন ও ট্যাগ */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10 pointer-events-none">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border ${item.badgeBg}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* টেক্সট কন্টেইনার */}
                  <div className="absolute inset-0 px-5 sm:px-6 pb-6 sm:pb-7 pt-4 flex flex-col justify-end z-10 pointer-events-none overflow-hidden">
                    <div className="w-full sm:w-77.5 sm:min-w-77.5">
                      <div>
                        <div className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 font-medium truncate mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>

                      <div
                        className={`overflow-hidden transition-all duration-400 ease-out ${
                          cardsCount === 1 || isExpanded
                            ? "max-h-32 opacity-100 mt-3 pt-3 border-t border-slate-100"
                            : "max-h-0 opacity-0 mt-0 pt-0 border-transparent"
                        }`}
                      >
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
