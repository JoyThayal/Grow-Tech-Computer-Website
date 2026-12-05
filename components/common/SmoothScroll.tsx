"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // স্ক্রোল কতটা সময় ধরে মসৃণ হবে
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // প্রিমিয়াম ফিজিক্স
      smoothWheel: true,
      wheelMultiplier: 1, // মাউস হুইলের গতি
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // 🔄 রুট (পেজ) পরিবর্তন হলেই কোনো smooth scroll অ্যানিমেশন ছাড়া সাথে সাথে একদম ওপরে চলে যাবে
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return <>{children}</>;
}