import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Grow Tech Computer Solutions",
  description:
    "Read how Grow Tech Computer Solutions protects your personal data, repair device privacy, and cyber cafe documents in Madhyamgram, Kolkata.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-800 pt-24 sm:pt-28 pb-20 px-4 sm:px-8 md:px-12 lg:px-16 font-sans selection:bg-cyan-500 selection:text-white">
      <div className="mx-auto max-w-7xl">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-cyan-700 hover:text-cyan-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Header Card */}
        <div className="rounded-3xl border border-neutral-200 bg-neutral-50/80 p-6 sm:p-10 lg:p-12 mb-8 shadow-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-600/25 bg-cyan-50 text-cyan-800 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-cyan-600" />
            <span>Data &amp; Document Privacy</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-950 tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-mono text-neutral-500">
            Effective Date: December 2026 • Grow Tech Computer Solutions
          </p>
          <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-5xl">
            At{" "}
            <strong className="text-neutral-950">
              Grow Tech Computer Solutions
            </strong>{" "}
            (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;),
            operating at{" "}
            <span className="text-cyan-700 font-mono font-medium text-xs sm:text-sm">
              computersolutions.thegrowtech.in
            </span>{" "}
            and our physical clinic in Madhyamgram, Kolkata, safeguarding your
            personal information, device storage, and cyber cafe documents is a
            core priority under applicable Indian data protection laws,
            including the Digital Personal Data Protection Act, 2023.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 lg:p-12 text-sm sm:text-base leading-relaxed shadow-xs">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              1. Information We Collect
            </h2>
            <p className="text-neutral-700">
              When you visit our website, book a hardware repair, or use our
              cyber cafe services, we may collect:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
              <li>
                <strong className="text-neutral-950">
                  Booking &amp; Contact Details:
                </strong>{" "}
                Your name, phone/WhatsApp number, email address, home/office
                address (for pick-up or on-site service), and device issue
                descriptions submitted via our booking or contact forms.
              </li>
              <li>
                <strong className="text-neutral-950">
                  Cyber Cafe &amp; Form-Filling Documents:
                </strong>{" "}
                Files, photos, or identity details temporarily shared by you at
                our shop or via WhatsApp/email solely for printing, scanning, or
                online portal applications.
              </li>
              <li>
                <strong className="text-neutral-950">
                  Device &amp; Technical Logs:
                </strong>{" "}
                Basic website analytics such as approximate city/region,
                browser/device type, and page views collected with your cookie
                consent to improve site performance.
              </li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              2. Strict Cyber Cafe &amp; Device Data Privacy
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
              <li>
                <strong className="text-neutral-950">
                  Zero Unauthorised Access:
                </strong>{" "}
                During PC/laptop diagnostics, SSD upgrades, or OS installations,
                our technicians do not browse, copy, or access your personal
                photos, videos, or private folders.
              </li>
              <li>
                <strong className="text-neutral-950">
                  Prompt Document Deletion:
                </strong>{" "}
                Any documents, PDFs, or application credentials shared for cyber
                cafe printing or online form filling are permanently deleted
                from our shop systems once your task is completed.
              </li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              3. How We Use &amp; Share Information
            </h2>
            <p className="text-neutral-700">
              We never sell or rent your personal data. Information collected is
              used strictly to confirm repair or service bookings, provide price
              estimates, send status updates, and maintain internal service
              records. We rely on trusted infrastructure providers—such as{" "}
              <strong className="text-neutral-950">Supabase</strong> (database
              storage), <strong className="text-neutral-950">Resend</strong>{" "}
              (booking email alerts), and{" "}
              <strong className="text-neutral-950">Vercel</strong> (secure
              hosting)—to process requests safely.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              4. Cookies &amp; Location Preferences
            </h2>
            <p className="text-neutral-700">
              Our website uses cookies and optional city-level geolocation
              analytics (controlled via our Cookie Banner) to understand local
              service demand and keep the site running smoothly. You may decline
              non-essential cookies or clear browser cookies at any time.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              5. Contact Us
            </h2>
            <p className="text-neutral-700">
              For any privacy concerns or to request removal of your booking
              records, contact our team directly:
            </p>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 space-y-2.5 text-xs sm:text-sm">
              <p className="font-bold text-neutral-950">
                Grow Tech Computer Solutions
              </p>
              <p className="flex items-start gap-2.5 text-neutral-700">
                <MapPin className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                <span>
                  Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132, West
                  Bengal, India
                </span>
              </p>
              <p className="flex items-center gap-2.5 text-neutral-700">
                <Phone className="w-4 h-4 text-cyan-600 shrink-0" />
                <span>+91 890 2709 631</span>
              </p>
              <p className="flex items-center gap-2.5 text-neutral-700">
                <Mail className="w-4 h-4 text-cyan-600 shrink-0" />
                <a
                  href="mailto:support@thegrowtech.in"
                  className="text-cyan-700 font-medium hover:underline"
                >
                  support@thegrowtech.in
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
