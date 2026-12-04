import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Book Computer Repair or Cyber Cafe Slot Online in Madhyamgram | Grow Tech",
  description:
    "Reserve your queue-free laptop repair, PC diagnostics, or cyber cafe service slot online at Grow Tech Computer Solutions (Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132). Zero advance payment required.",
  keywords: [
    "book laptop repair Madhyamgram",
    "online computer service booking Katakhal",
    "cyber cafe slot booking Madhyamgram Kolkata",
    "Grow Tech service booking",
  ],
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Book Your Service Slot Online | Grow Tech Computer Solutions",
    description:
      "Instant WhatsApp & Email booking for laptop repair and online cyber cafe services at Katakhal, Madhyamgram, Kolkata - 700132.",
    url: "https://computersolutions.thegrowtech.in/book",
  },
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
