"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cyberCategories } from "@/app/data/cyberCafeServicesData";
import CyberCategoryCard from "@/app/cyber-cafe/CyberCategoryCard";
import CyberTrustBar from "@/app/cyber-cafe/CyberTrustBar";

export default function CyberCafePage() {
  const router = useRouter();
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    "seasonal_services",
  );
  const [searchQuery, setSearchQuery] = useState("");

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const handleSelectService = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetUrl: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(targetUrl);
  };

  const isSearching = searchQuery.trim().length > 0;

  // সার্চ কুয়েরি অনুযায়ী ক্যাটাগরি ও ভেতরের সার্ভিস ফিল্টারিং
  const filteredCategories = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return cyberCategories;

    return cyberCategories
      .map((cat) => {
        const matchesCategory =
          cat.title.toLowerCase().includes(q) ||
          cat.desc.toLowerCase().includes(q) ||
          cat.tag.toLowerCase().includes(q);

        if (matchesCategory) return cat;

        const matchedServices = cat.services.filter((service) =>
          service.name.toLowerCase().includes(q),
        );

        if (matchedServices.length > 0) {
          return { ...cat, services: matchedServices };
        }

        return null;
      })
      .filter((cat): cat is NonNullable<typeof cat> => cat !== null);
  }, [searchQuery]);

  return (
    <main className="w-full min-h-screen bg-[#e6ecf2] text-slate-700 pt-24 md:pt-28 pb-20 px-4 sm:px-8 md:px-14 lg:px-20 font-sans selection:bg-cyan-600 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-14">
        {/* Top Header */}
        <div className="space-y-4 max-w-3xl">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-[10px] md:text-[11px] font-mono tracking-wider text-cyan-700 shadow-[inset_2px_2px_5px_#c8d0d8,inset_-2px_-2px_5px_#ffffff]">
              CYBER CAFE &amp; DIGITAL DESK · MADHYAMGRAM, KOLKATA
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-800 leading-tight">
            Cyber Cafe &amp; Digital{" "}
            <span className="text-cyan-600">Service &amp; Price Chart</span>
          </h1>
          <p className="text-slate-500 text-xs md:text-base leading-relaxed">
            Transparent online processing and service rates at Grow Tech. Tap or
            click on any specific task below to instantly book your queue-free
            desk slot. 🖨️✨
          </p>

          <div className="p-4 rounded-2xl bg-[#e6ecf2] shadow-[inset_3px_3px_6px_#c8d0d8,inset_-3px_-3px_6px_#ffffff] text-xs text-slate-600 space-y-1">
            <span className="font-bold text-slate-700 block uppercase font-mono">
              ⚠️ Service Note:
            </span>
            <p>
              Charges below indicate baseline starting service fees. Government
              fees, official portal charges, taxes, and stamp duties are charged
              separately where applicable.
            </p>
          </div>
        </div>

        {/* 🔍 Neumorphic Search Bar */}
        <div className="max-w-2xl">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-cyan-600 absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search service (e.g., PAN, Aadhaar, Trade License, Porcha, Birth Certificate)..."
              className="w-full bg-[#e6ecf2] rounded-2xl pl-11 pr-11 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-[inset_3px_3px_6px_#c8d0d8,inset_-3px_-3px_6px_#ffffff] outline-none transition-all focus:ring-2 focus:ring-cyan-500/40"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 w-7 h-7 rounded-full flex items-center justify-center text-slate-500 hover:text-cyan-700 shadow-[2px_2px_4px_#c8d0d8,-2px_-2px_4px_#ffffff] transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Masonry Grid / Empty State */}
        {filteredCategories.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredCategories.map((cat) => (
              <CyberCategoryCard
                key={cat.id}
                cat={cat}
                isOpen={isSearching ? true : openAccordion === cat.id}
                onToggle={() => toggleAccordion(cat.id)}
                onSelectService={handleSelectService}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-3xl bg-[#e6ecf2] shadow-[inset_4px_4px_8px_#c8d0d8,inset_-4px_-4px_8px_#ffffff] text-center space-y-2">
            <p className="text-base font-bold text-slate-700">
              No matching service found
            </p>
            <p className="text-xs text-slate-500">
              We couldn&apos;t find anything for{" "}
              <span className="font-semibold text-cyan-700">
                &ldquo;{searchQuery}&rdquo;
              </span>
              . Try searching with another keyword like PAN, Voter, Ration, or
              License.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-cyan-700 bg-[#e6ecf2] shadow-[3px_3px_6px_#c8d0d8,-3px_-3px_6px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d0d8,inset_-2px_-2px_4px_#ffffff] transition cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Trust Bar */}
        <CyberTrustBar />
      </div>
    </main>
  );
}
