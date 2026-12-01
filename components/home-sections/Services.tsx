"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ChipLevelVisual from "../services/ChipLevelVisual";
import InstantDigitalVisual from "../services/InstantDigitalVisual";
import SharpPrintsVisual from "../services/SharpPrintsVisual";
import SpeedBoostVisual from "../services/SpeedBoostVisual";
import CustomPcVisual from "../services/CustomPcVisual";
import PrivacyVisual from "../services/PrivacyVisual";

const servicesCards = [
  {
    id: 1,
    title: "Chip-Level Care",
    desc: "Precision motherboard diagnosis, screen replacements, thermal servicing, and liquid damage fixes to bring your device back to life.",
    boxClass: "lg:row-span-2 flex-col-reverse justify-between",
  },
  {
    id: 2,
    title: "Instant Digital Hub",
    desc: "Error-free government job applications, university forms, PAN/Aadhaar updates, and quick utility bill payments without the hassle.",
    boxClass:
      "lg:col-span-2 flex-col-reverse sm:flex-row justify-between items-center gap-4",
  },
  {
    id: 3,
    title: "Printer Repair",
    desc: "Quick fixes for paper jams, ink refilling, cartridge issues, and roller or head servicing for all printer models.",
    boxClass: "lg:col-span-1 lg:row-span-1 flex-col justify-between",
  },
  {
    id: 4,
    title: "Speed Boost",
    desc: "Supercharge slow laptops and desktops with high-speed SSDs, RAM expansions, and clean OS installations.",
    boxClass: "lg:col-span-1 lg:row-span-1 flex-col justify-between",
  },
  {
    id: 5,
    title: "Built for Power",
    desc: "Tailored custom desktop setups configured for gaming, video editing, and heavy office workloads within your budget.",
    boxClass:
      "lg:col-span-2 flex-col-reverse sm:flex-row justify-between items-center gap-4",
  },
  {
    id: 6,
    title: "100% Privacy",
    desc: "Safe document handling, zero data leakage during servicing, and clear upfront pricing with genuine guidance.",
    boxClass: "lg:col-span-1 flex-col justify-between",
  },
];

export default function ServicesSection() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // ডিভাইসটি মোবাইল/ট্যাবলেট কি না তা চেক করা হচ্ছে
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 1024);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const renderVisual = (id: number, isActive: boolean) => {
    switch (id) {
      case 1:
        return <ChipLevelVisual isHovered={isActive} />;
      case 2:
        return <InstantDigitalVisual isHovered={isActive} />;
      case 3:
        return <SharpPrintsVisual isHovered={isActive} />;
      case 4:
        return <SpeedBoostVisual isHovered={isActive} />;
      case 5:
        return <CustomPcVisual isHovered={isActive} />;
      case 6:
        return <PrivacyVisual isHovered={isActive} />;
      default:
        return null;
    }
  };

  return (
    <section
      id="services"
      className="w-full bg-[#f4f4f4] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 flex flex-col items-center justify-center"
    >
      {/* হেডার */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full flex flex-col justify-between items-center mb-10 sm:mb-12 lg:mb-14 text-center"
      >
        <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-cyan-600 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full mb-3">
          Our Expertise
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight w-full sm:w-4/5 lg:w-1/2">
          Smart Solutions for Every Device and Document.
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm mt-3 w-full sm:w-4/5 lg:w-[55%] leading-relaxed">
          Whether it’s upgrading your slow computer, fixing hardware glitches,
          or handling urgent online services—get everything done under one roof
          with speed and precision.
        </p>
      </motion.div>

      {/* বেন্টো গ্রিড কন্টেইনার */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 gap-5 lg:gap-6 w-full max-w-7xl h-auto lg:h-240">
        {servicesCards.map((card, index) => {
          const isActive = activeId === card.id;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              // ডেস্কটপে হোভার করলে চলবে
              onMouseEnter={() => !isMobile && setActiveId(card.id)}
              onMouseLeave={() => !isMobile && setActiveId(null)}
              // মোবাইলে কার্ডে ট্যাপ করলেও টগল হবে
              onClick={() => isMobile && setActiveId(isActive ? null : card.id)}
              className={`bg-white rounded-3xl p-6 sm:p-7 lg:p-8 relative border border-slate-200/80 shadow-xs flex gap-6 sm:gap-7 ${card.boxClass}`}
            >
              {/* মোবাইলে স্ক্রল করে কার্ডটি স্ক্রিনের মাঝখানে এলে অটোমেটিক অ্যানিমেশন চালু হবে */}
              {isMobile && (
                <motion.div
                  viewport={{ amount: 0.65 }}
                  onViewportEnter={() => setActiveId(card.id)}
                  onViewportLeave={() =>
                    setActiveId((prev) => (prev === card.id ? null : prev))
                  }
                  className="absolute inset-0 pointer-events-none"
                />
              )}

              {/* কার্ডের টেক্সট কন্টেন্ট */}
              <div className="z-10 text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              {/* কাস্টম Framer Motion ভিজ্যুয়াল */}
              {renderVisual(card.id, isActive)}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
