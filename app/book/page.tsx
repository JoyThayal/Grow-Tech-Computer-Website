"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useGeolocation } from "@/components/hooks/useGeolocation";
import ServiceCategoryModal from "@/components/ui/ServiceCategoryModal";
import BookingSummary from "@/app/book/BookingSummary";
import BookingForm from "@/app/book/BookingForm";
import BookingSuccessModal from "@/app/book/BookingSuccessModal";

function BookingCanvas() {
  const params = useSearchParams();
  const { getCoordinates, detecting } = useGeolocation();
  const [emailOpened, setEmailOpened] = useState(false);

  const [submittingMode, setSubmittingMode] = useState<
    "whatsapp" | "email" | null
  >(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [waLink, setWaLink] = useState("");
  const [waBlocked, setWaBlocked] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [locationError, setLocationError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const service = params.get("service");
  const issue = params.get("issue");
  const category = params.get("category");
  const exactPrice = params.get("price");

  const showCategoryModal = !service || !category;

  const isCyberCafe =
    category?.toLowerCase().includes("cyber") ||
    category?.toLowerCase().includes("cafe");

  const theme = {
    focusColor: isCyberCafe ? "#06b6d4" : "#cb784a",
    bgGlow: isCyberCafe ? "bg-cyan-500/8" : "bg-[#cb784a]/8",
    border: isCyberCafe ? "border-cyan-500/25" : "border-[#cb784a]/25",
    text: isCyberCafe ? "text-cyan-600" : "text-[#cb784a]",
    dot: isCyberCafe ? "bg-cyan-500" : "bg-[#cb784a]",
    selection: isCyberCafe ? "selection:bg-cyan-600" : "selection:bg-[#cb784a]",
    button: isCyberCafe
      ? "bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600 shadow-cyan-600/20"
      : "bg-gradient-to-r from-[#cb784a] to-[#d9885b] hover:from-[#b5673d] hover:to-[#cb784a] shadow-[#cb784a]/20",
  };

  // 📅 ডাইনামিক আজকের তারিখ ও ২ দিন পরের সম্ভাব্য সময়
  const today = new Date();
  const assignedDay = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const targetDate = new Date(today);
  targetDate.setDate(today.getDate() + 2);
  const assignedSlot = `Est. Within 2 Days (By ${targetDate.toLocaleDateString("en-IN", { day: "2-digit", month: "short" })})`;

  // ডাইনামিক Google Maps লিংক জেনারেট করা
  const liveMapsLink = coords
    ? `https://www.google.com/maps?q=${coords.lat},${coords.lng}`
    : location.trim()
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.trim())}`
      : null;

  // Live GPS দিয়ে লোকেশন ফেচ করার ফাংশন
  const handleDetectLocation = () => {
    setLocationError(null);
    getCoordinates(
      ({ locationName, lat, lng }) => {
        setLocation(locationName);
        setCoords({ lat, lng });
      },
      (errMsg) => {
        setLocationError(errMsg);
      },
    );
  };

  // কমন বুকিং প্রসেস ফাংশন (WhatsApp এবং Email দুই মোডের জন্যই কাজ করবে)
  const processBooking = (mode: "whatsapp" | "email") => {
    setPhoneError(null);

    if (!name.trim()) {
      alert("Please enter your full name.");
      return;
    }

    const indianPhoneRegex = /^[6-9]\d{9}$/;
    if (!indianPhoneRegex.test(phone.trim())) {
      setPhoneError(
        "Please enter a valid 10-digit Indian mobile number (starting with 6-9).",
      );
      return;
    }

    setSubmittingMode(mode);

    const serviceTitle = `${isCyberCafe ? "Cyber Cafe" : "Hardware Repair"} - ${service || "Direct Counter"}`;
    const taskTitle = issue || "General Service";
    const finalPrice = exactPrice
      ? decodeURIComponent(exactPrice)
      : "₹100 (Counter Pay)";

    // ১. WhatsApp লিংক তৈরি রাখা
    const whatsappNumber = "918902709631";
    const waText = `Hello *Grow Tech*! I want to book a service:\n\n• *Name:* ${name.trim()}\n• *Phone:* ${phone.trim()}\n• *Service:* ${serviceTitle}\n• *Issue/Task:* ${taskTitle}\n• *Est. Price:* ${finalPrice}${location.trim() ? `\n• *Location:* ${location.trim()}` : ""}${liveMapsLink && coords ? `\n• *GPS Pin:* ${liveMapsLink}` : ""}${message.trim() ? `\n• *Note:* ${message.trim()}` : ""}`;

    const generatedUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
    setWaLink(generatedUrl);

    // ২. মোড অনুযায়ী WhatsApp অথবা Email অ্যাপ ওপেন করা
    if (mode === "whatsapp") {
      setEmailOpened(false);
      const popup = window.open(generatedUrl, "_blank");
      if (!popup || popup.closed || typeof popup.closed === "undefined") {
        setWaBlocked(true);
      } else {
        setWaBlocked(false);
      }

      setShowSuccessModal(true);
      setSubmittingMode(null);
      return;
    }

    if (mode === "email") {
      setWaBlocked(false);

      const emailSubject = `💻 [Computer Solutions] New Booking: ${name.trim()} (${serviceTitle})`;
      const emailBodyLines = [
        `Hello Grow Tech Computer Solutions,`,
        ``,
        `I would like to book a service. Here are my details:`,
        `• Name: ${name.trim()}`,
        `• Phone / WhatsApp: ${phone.trim()}`,
        `• Service: ${serviceTitle}`,
        `• Issue / Task: ${taskTitle}`,
        `• Est. Price: ${finalPrice}`,
        `• Preferred Slot: ${assignedDay} (${assignedSlot})`,
        location.trim() ? `• Location: ${location.trim()}` : null,
        liveMapsLink && coords ? `• GPS Pin: ${liveMapsLink}` : null,
        message.trim() ? `• Note: ${message.trim()}` : null,
        ``,
        `Please confirm my booking.`,
      ].filter((line) => line !== null);

      const encodedSubject = encodeURIComponent(emailSubject);
      const encodedBody = encodeURIComponent(emailBodyLines.join("\n"));

      // 📱 মোবাইল হলে ফোনের Email/Gmail অ্যাপ খুলবে, আর 💻 পিসি হলে সরাসরি Gmail Web খুলবে
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (isMobile) {
        window.location.href = `mailto:bookings@thegrowtech.in?subject=${encodedSubject}&body=${encodedBody}`;
      } else {
        const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=bookings@thegrowtech.in&su=${encodedSubject}&body=${encodedBody}`;
        window.open(gmailWebUrl, "_blank", "noopener,noreferrer");
      }

      // ✅ Email মোডে ইনলাইন নোটিফিকেশন ব্যানার দেখানো হলো
      setEmailOpened(true);
      setSubmittingMode(null);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processBooking("whatsapp");
  };

  const handleEmailBookingSubmit = () => {
    processBooking("email");
  };

  return (
    <div
      className={`min-h-screen bg-[#f4f7fa] text-slate-800 flex flex-col justify-between font-sans px-4 sm:px-8 md:px-12 lg:px-20 py-8 sm:py-14 ${theme.selection} selection:text-white relative overflow-hidden`}
    >
      {/* Subtle Ambient Glows */}
      <div
        className={`absolute -top-24 -left-24 w-96 h-96 ${theme.bgGlow} rounded-full blur-3xl pointer-events-none`}
      />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-slate-300/30 rounded-full blur-3xl pointer-events-none" />

      {/* Minimal Header */}
      <header className="relative z-10 flex items-center justify-between gap-4 border-b border-slate-200/80 pb-5 max-w-4xl mx-auto w-full">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <span className="w-7 h-7 rounded-full bg-white border border-slate-200/80 flex items-center justify-center shadow-2xs group-hover:-translate-x-0.5 transition-transform">
            <ArrowLeft className="w-3.5 h-3.5" />
          </span>
          <span>Back to Home</span>
        </Link>

        <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-wider text-slate-600 uppercase bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs px-3.5 py-1.5 rounded-full">
          <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
          <span>Grow Tech · {isCyberCafe ? "Cyber Desk" : "Repair Desk"}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-3xl mx-auto w-full py-8 sm:py-12 space-y-8 sm:space-y-10">
        <div className="space-y-3">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.bgGlow} border ${theme.border} ${theme.text} text-[11px] font-mono font-medium tracking-wide`}
          >
            {isCyberCafe
              ? "DIGITAL & CYBER SERVICES"
              : "PRECISION HARDWARE CARE"}
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Confirm Your <span className={theme.text}>Service Request</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
            Complete your details below to reserve your priority slot via
            WhatsApp or instant Email confirmation.
          </p>

          <div className="pt-2">
            <BookingSummary
              service={service}
              issue={issue}
              exactPrice={exactPrice}
              isCyberCafe={isCyberCafe}
              assignedDay={assignedDay}
              assignedSlot={assignedSlot}
              theme={theme}
            />
          </div>
        </div>

        <div className="w-full min-w-0 bg-white/80 backdrop-blur-xl border border-white rounded-3xl p-5 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <BookingForm
            name={name}
            setName={setName}
            phone={phone}
            setPhone={(val) => {
              setPhone(val);
              if (val.length === 0) {
                setPhoneError(null);
              } else if (!/^[6-9]/.test(val)) {
                setPhoneError("Mobile number must start with 6, 7, 8, or 9.");
              } else if (val.length < 10) {
                setPhoneError(`Enter 10 digits (${val.length}/10)`);
              } else {
                setPhoneError(null);
              }
            }}
            location={location}
            setLocation={(val) => {
              setLocation(val);
              setCoords(null);
              setLocationError(null);
            }}
            onDetectLocation={handleDetectLocation}
            detectingLocation={detecting}
            phoneError={phoneError}
            locationError={locationError}
            hasGpsCoords={Boolean(coords)}
            mapsLink={liveMapsLink}
            message={message}
            setMessage={setMessage}
            onSubmit={handleBookingSubmit}
            onEmailSubmit={handleEmailBookingSubmit}
            submittingMode={submittingMode}
            theme={theme}
          />
          {emailOpened && (
            <div className="mt-5 p-4 rounded-2xl bg-cyan-50/90 border border-cyan-200/80 text-xs text-slate-700 flex items-start justify-between gap-3 animate-in fade-in duration-300">
              <div className="flex items-start gap-3">
                <span className="text-base leading-none mt-0.5">📩</span>
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900">
                    Email compose window opened!
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Once you press <strong>Send</strong> in Gmail or your Email
                    app, your booking will reach{" "}
                    <span className="font-mono text-cyan-700">
                      bookings@thegrowtech.in
                    </span>
                    . We will reply shortly!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEmailOpened(false)}
                className="text-slate-400 hover:text-slate-700 font-bold px-1.5 py-0.5 rounded-lg cursor-pointer"
                aria-label="Dismiss notice"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 pt-5 max-w-4xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <span className="font-mono text-[11px] tracking-wider uppercase text-slate-400">
          Grow Tech Katakhal · Madhyamgram · Zero Advance Required
        </span>
        <div className="flex items-center gap-2 text-slate-600 font-medium">
          <ShieldCheck className="w-4 h-4 text-[#25D366] shrink-0" />
          <span className="text-xs">Pay securely at counter after service</span>
        </div>
      </footer>

      {/* Modals */}
      <ServiceCategoryModal isOpen={showCategoryModal} />

      <BookingSuccessModal
        isOpen={showSuccessModal}
        serviceName={service || "Hardware & Cyber Service"}
        assignedDay={assignedDay}
        assignedSlot={assignedSlot}
        whatsappUrl={waLink}
        isWaBlocked={waBlocked}
        theme={theme}
      />
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f4f7fa] flex items-center justify-center font-mono text-xs text-slate-400">
          Preparing booking desk...
        </div>
      }
    >
      <BookingCanvas />
    </Suspense>
  );
}
