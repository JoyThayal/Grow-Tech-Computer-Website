import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "PC & Laptop Repair Price Chart in Madhyamgram, Kolkata | Chip-Level Service",
  description:
    "Check transparent PC, laptop, and motherboard chip-level repair rates at Grow Tech Computer Solutions (Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132). Book your priority repair slot online.",
  keywords: [
    "laptop repair price Madhyamgram",
    "computer repair shop Katakhal Madhyamgram",
    "chip level motherboard repair Kolkata 700132",
    "PC service center Netaji Nagar Madhyamgram",
    "SSD RAM upgrade Madhyamgram",
  ],
  alternates: {
    canonical: "/repair",
  },
  openGraph: {
    title: "PC & Laptop Repair Price Chart | Grow Tech Madhyamgram",
    description:
      "Transparent starting rates for desktop, laptop, and chip-level diagnostics in Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132.",
    url: "https://computersolutions.thegrowtech.in/repair",
  },
};

export default function RepairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
