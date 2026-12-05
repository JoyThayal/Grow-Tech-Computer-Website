import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import SmoothScroll from "@/components/common/SmoothScroll";
import ScrollToTop from "@/components/common/ScrollToTop";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Suspense } from "react";
import AnalyticsTracker from "@/components/AnalyticsTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://computersolutions.thegrowtech.in"),
  title: {
    default:
      "Grow Tech Computer Solutions | Laptop Repair, PC Build & Cyber Cafe in Madhyamgram, Kolkata",
    template: "%s | Grow Tech Computer Solutions",
  },
  description:
    "Best computer & laptop repairing center in Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132. We offer chip-level motherboard repair, custom PC builds, SSD/RAM upgrades, computer accessories sales, and all online cyber cafe services.",
  keywords: [
    "Grow Tech Computer Solutions",
    "laptop repair in Madhyamgram",
    "computer repair near Katakhal Madhyamgram",
    "computer shop in Netaji Nagar Madhyamgram",
    "PC build Madhyamgram Kolkata 700132",
    "chip level laptop repair Madhyamgram",
    "computer accessories shop Madhyamgram",
    "cyber cafe in Madhyamgram Kolkata",
    "PAN Aadhaar online service Madhyamgram",
    "thegrowtech.in",
  ],
  authors: [{ name: "Grow Tech", url: "https://thegrowtech.in" }],
  creator: "Grow Tech",
  publisher: "Grow Tech Computer Solutions",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://computersolutions.thegrowtech.in",
    siteName: "Grow Tech Computer Solutions",
    title:
      "Grow Tech Computer Solutions | Laptop Repair, Hardware Sales & Cyber Cafe in Madhyamgram",
    description:
      "Trusted computer & laptop repairing, hardware accessories sales, and fast online cyber cafe services at Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Grow Tech Computer Solutions - Madhyamgram, Kolkata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Grow Tech Computer Solutions | Repair & Cyber Cafe in Madhyamgram, Kolkata",
    description:
      "Computer & laptop repairing, custom PC builds, hardware sales, and online cyber cafe services at Katakhal, Madhyamgram - 700132.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    name: "Grow Tech Computer Solutions",
    url: "https://computersolutions.thegrowtech.in",
    telephone: "+91-8902709631",
    email: "support@thegrowtech.in",
    openingHours: "Mo-Su 10:00-22:00",
    logo: "https://computersolutions.thegrowtech.in/images/logo.png",
    image: "https://computersolutions.thegrowtech.in/images/logo.png",
    description:
      "Computer & Laptop Repairing, Hardware & Accessories Sales, and Cyber Cafe Services at Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Netaji Nagar, Katakhal, Madhyamgram",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700132",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Madhyamgram" },
      { "@type": "City", name: "Kolkata" },
      { "@type": "Place", name: "Katakhal" },
      { "@type": "AdministrativeArea", name: "North 24 Parganas" },
    ],
    priceRange: "₹₹",
    sameAs: [
      "https://thegrowtech.in",
      "https://digitalsolutions.thegrowtech.in",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* 🏪 LocalBusiness JSON-LD Schema for Google Local SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        {/* 🎥 Microsoft Clarity Tracking Script */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ynoi5vrczz");
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <SmoothScroll>{children}</SmoothScroll>
        <Footer />
        <ScrollToTop />

        {/* 📊 Google Analytics 4 */}
        <GoogleAnalytics gaId="G-MF5LLST89L" />

        {/* 🚀 Grow Tech Custom Analytics */}
        <Suspense fallback={null}>
          <AnalyticsTracker site="computer-solutions" />
        </Suspense>
      </body>
    </html>
  );
}
