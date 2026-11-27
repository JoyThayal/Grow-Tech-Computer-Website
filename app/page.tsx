import Hero from "../components/home-sections/Hero";
import Services from "../components/home-sections/Services";
import HowItWorks from "../components/home-sections/HowItWorks";
import WhyChooshUs from "../components/home-sections/WhyChooshUs";
import RatesRolodex from "../components/home-sections/RatesRolodex";
import BeforeAfter from "../components/home-sections/BeforeAfter";
import Testimonial from "../components/home-sections/Testimonial";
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
