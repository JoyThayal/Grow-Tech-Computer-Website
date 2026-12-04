import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Cyber Cafe & Online Services Price Chart in Madhyamgram, Kolkata | PAN, Aadhaar & Print",
  description:
    "Fast & reliable cyber cafe in Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132. Check service rates for PAN card, Aadhaar update, Voter ID, passport, online form fill-up, Xerox, and color printing at Grow Tech.",
  keywords: [
    "cyber cafe in Madhyamgram",
    "online form fill up Katakhal Madhyamgram",
    "PAN card center Netaji Nagar Madhyamgram",
    "Aadhaar voter ID online service Kolkata 700132",
    "Xerox and print shop near me Madhyamgram",
    "Grow Tech Cyber Cafe",
  ],
  alternates: {
    canonical: "/cyber-cafe",
  },
  openGraph: {
    title: "Cyber Cafe & Digital Services Price Chart | Grow Tech Madhyamgram",
    description:
      "Queue-free online form fill-up, PAN/Aadhaar services, Xerox, and high-speed printing at Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132.",
    url: "https://computersolutions.thegrowtech.in/cyber-cafe",
  },
};

export default function CyberCafeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
