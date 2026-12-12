import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Grow Tech Computer Solutions",
  description:
    "Read the Terms & Conditions for PC & laptop repair, component upgrades, warranty terms, and cyber cafe services at Grow Tech Computer Solutions.",
};

export default function TermsAndConditionsPage() {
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
            <FileText className="w-4 h-4 text-cyan-600" />
            <span>Clinic &amp; Service Policy</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-950 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-mono text-neutral-500">
            Last Updated: December 2026 • Grow Tech Computer Solutions
          </p>
          <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-5xl">
            Welcome to{" "}
            <strong className="text-neutral-950">
              Grow Tech Computer Solutions
            </strong>
            . By booking a repair appointment online (
            <span className="text-cyan-700 font-mono font-medium text-xs sm:text-sm">
              computersolutions.thegrowtech.in
            </span>
            ) or availing hardware repair, component sales, and cyber cafe
            services at our Madhyamgram clinic, you agree to the following
            terms.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 lg:p-12 text-sm sm:text-base leading-relaxed shadow-xs">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              1. Diagnostics, Estimates &amp; Approval
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
              <li>
                Rates displayed on our website are standard starting estimates;
                final repair costs depend on physical hardware inspection and
                exact component pricing.
              </li>
              <li>
                No paid component replacement or motherboard repair is carried
                out without your prior approval of the estimated cost.
              </li>
              <li>
                If a device is diagnosed and you choose not to proceed with the
                repair, a nominal inspection/diagnostic fee may apply as
                communicated during check-in.
              </li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              2. Customer Data Backup Responsibility
            </h2>
            <p className="text-neutral-700">
              While we take utmost care to protect your storage drives, hardware
              failures, OS installations, or motherboard repairs carry inherent
              risks. Customers are strongly advised to back up all important
              data prior to submitting any PC, laptop, or storage device. Grow
              Tech Computer Solutions is not liable for data loss caused by
              pre-existing drive corruption or hardware failure.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              3. Component &amp; Service Warranty
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
              <li>
                <strong className="text-neutral-950">
                  New Hardware Parts:
                </strong>{" "}
                Brand-new SSDs, RAM, keyboards, batteries, and accessories carry
                official manufacturer/seller warranty as specified on your
                invoice.
              </li>
              <li>
                <strong className="text-neutral-950">
                  Warranty Exclusions:
                </strong>{" "}
                Warranty does not cover physical damage, liquid spills, power
                surge/burn damage, tampered warranty seals, or software/virus
                issues arising after delivery.
              </li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              4. Cyber Cafe &amp; Online Application Terms
            </h2>
            <p className="text-neutral-700">
              For online government/exam form submissions, card services, and
              printing, customers must verify all personal details, spellings,
              dates, and uploaded documents on screen before final submission or
              printing. Once an online portal application is submitted or a
              document is printed with your confirmation, fees paid are
              non-refundable.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              5. Unclaimed Devices &amp; Payments
            </h2>
            <p className="text-neutral-700">
              Completed repairs must be collected within 15 days of notification
              upon full payment via cash or UPI. Grow Tech Computer Solutions
              shall not be responsible for devices left unclaimed beyond 45
              days.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              6. Governing Law
            </h2>
            <p className="text-neutral-700">
              These terms are governed by the laws of India, with exclusive
              jurisdiction in Kolkata / North 24 Parganas, West Bengal.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-neutral-200">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
              7. Clinic Address &amp; Support
            </h2>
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
