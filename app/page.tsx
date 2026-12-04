import type { Metadata } from "next";
import Hero from "../components/home-sections/Hero";
import Services from "../components/home-sections/Services";
import HowItWorks from "../components/home-sections/HowItWorks";
import WhyChooshUs from "../components/home-sections/WhyChooshUs";
import RatesRolodex from "../components/home-sections/RatesRolodex";
import BeforeAfter from "../components/home-sections/BeforeAfter";
import Testimonial from "../components/home-sections/Testimonial";

export const metadata: Metadata = {
  title:
    "Grow Tech Computer Solutions | Laptop Repair, PC Build & Cyber Cafe in Madhyamgram, Kolkata",
  description:
    "Trusted computer & laptop repair center, custom PC build, hardware accessories shop, and fast online cyber cafe in Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <WhyChooshUs />
      <RatesRolodex />
      <BeforeAfter />
      <Testimonial />
    </main>
  );
}
