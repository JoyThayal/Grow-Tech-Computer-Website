"use client";

import { useState } from "react";
import { Calendar, Clock, FileText, ChevronDown } from "lucide-react";
import { getMatchedRequirements } from "@/app/data/cyberRequirements";

interface BookingSummaryProps {
  service: string | null;
  issue: string | null;
  exactPrice: string | null;
  isCyberCafe?: boolean;
  assignedDay?: string;
  assignedSlot?: string;
  theme: {
    text: string;
    bgGlow: string;
    border: string;
  };
}

export default function BookingSummary({
  service,
  issue,
  exactPrice,
  isCyberCafe = false,
  assignedDay,
  theme,
}: BookingSummaryProps) {
  const [showDocs, setShowDocs] = useState(true);

  // 🔍 শুধুমাত্র Cyber Cafe হলে সিলেক্ট করা সার্ভিসের ডকুমেন্ট লিস্টগুলো খুঁজবে
  const matchedDocsList = isCyberCafe
    ? getMatchedRequirements(service, issue)
    : [];

  // 📅 যেদিন বুকিং করছে সেদিনের তারিখ এবং ২ দিন পরের সম্ভাব্য তারিখ
  const today = new Date();
  const formattedBookingDate =
    assignedDay ||
    today.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const estTargetDate = new Date(today);
  estTargetDate.setDate(today.getDate() + 2);
  const formattedTargetDate = estTargetDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });

  return (
    <div className="space-y-4">
      {/* Recap Card + Dynamic Cyber Cafe Document Accordion */}
      <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-300/50 overflow-hidden text-xs">
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-slate-400 font-mono uppercase block text-[11px]">
              Selected Module:
            </span>
            <span className="text-slate-800 font-bold text-sm">
              {service || "General Inspection"}
            </span>
          </div>
          <div className="sm:text-right space-y-1">
            <span className="text-slate-400 font-mono uppercase block text-[11px]">
              Target Issue / Task & Exact Price:
            </span>
            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <span
                className={`${theme.text} font-mono ${theme.bgGlow} px-2.5 py-1 rounded-md border ${theme.border} font-medium`}
              >
                {issue || "Standard Checkup"}
              </span>
              <span className="text-emerald-700 font-mono font-bold bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20 shadow-sm text-sm">
                {exactPrice ? decodeURIComponent(exactPrice) : "₹100"}
              </span>
            </div>
          </div>
        </div>

        {/* 📂 ডকুমেন্ট লিস্ট ম্যাচ করলেই কেবল অ্যাকর্ডিয়ন দেখাবে */}
        {matchedDocsList.length > 0 && (
          <div className="border-t border-slate-200/70 bg-slate-50/50">
            <button
              type="button"
              onClick={() => setShowDocs((prev) => !prev)}
              aria-expanded={showDocs}
              className="w-full px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-100/70 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                <FileText className={`w-4 h-4 ${theme.text} shrink-0`} />
                <span>
                  {matchedDocsList.length === 1
                    ? matchedDocsList[0].title
                    : `Required Documents Checklist (${matchedDocsList.length} Options)`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-600 font-medium shrink-0">
                <span>{showDocs ? "Hide" : "View List"}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    showDocs ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                showDocs
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 pt-1 space-y-4">
                  {matchedDocsList.map((docGroup, groupIdx) => (
                    <div key={groupIdx} className="space-y-2">
                      {matchedDocsList.length > 1 && (
                        <p className="text-[11px] font-bold text-cyan-700 uppercase tracking-wide px-1">
                          {docGroup.title}
                        </p>
                      )}

                      <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
                        {/* Table Header — মাঝখানে বর্ডার যোগ করা হয়েছে */}
                        <div className="grid grid-cols-12 bg-slate-100/90 border-b border-slate-200/80 text-[11px] font-mono uppercase tracking-wider text-slate-600 font-semibold divide-x divide-slate-200/80">
                          <div className="col-span-5 sm:col-span-4 px-4 py-2.5">
                            Requirement Type
                          </div>
                          <div className="col-span-7 sm:col-span-8 px-4 py-2.5">
                            Documents
                          </div>
                        </div>

                        {/* Table Rows — প্রতিটি সারির মাঝখানেও বর্ডার যোগ করা হয়েছে */}
                        <div className="divide-y divide-slate-200/70">
                          {docGroup.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-12 items-stretch hover:bg-cyan-50/30 transition-colors divide-x divide-slate-200/70"
                            >
                              <div className="col-span-5 sm:col-span-4 px-4 py-2.5 font-semibold text-slate-800">
                                {idx + 1}. {item.type}
                              </div>
                              <div className="col-span-7 sm:col-span-8 px-4 py-2.5 text-slate-600 leading-relaxed">
                                {item.documents}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Date & Est. 2 Days Delivery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-lg border border-white/50 shadow-md flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl ${theme.bgGlow} border ${theme.border} flex items-center justify-center ${theme.text} shrink-0`}
          >
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Booking Date
            </span>
            <span className="text-sm font-bold text-slate-800">
              {formattedBookingDate}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-lg border border-white/50 shadow-md flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl ${theme.bgGlow} border ${theme.border} flex items-center justify-center ${theme.text} shrink-0`}
          >
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Est. Completion
            </span>
            <span className="text-sm font-bold text-slate-800">
              Within 2 Days{" "}
              <span className="text-xs font-medium text-slate-500">
                (By {formattedTargetDate})
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
