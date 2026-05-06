import React, { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { LanguageProvider } from "../../context/LanguageContext";
import Navbar from "./Navbar";
import Hero from "./Hero";
import SocialProof from "./SocialProof";
import Features from "./Features";
import ProductPreview from "./ProductPreview";
import HowItWorks from "./HowItWorks";
import Comparison from "./Comparison";
import Benefits from "./Benefits";
import CTASection from "./CTASection";
import Footer from "./Footer";

export const LandingPage = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <LanguageProvider>
      <div className="relative bg-[#0B0B0B] text-white min-h-screen" data-testid="landing-root">
        <Navbar />
        <main>
          <Hero />
          <SocialProof />
          <Features />
          <ProductPreview />
          <HowItWorks />
          <Comparison />
          <Benefits />
          <CTASection />
        </main>
        <Footer />
        <Toaster
          theme="dark"
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#1A1A1A",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.08)",
            },
          }}
        />
      </div>
    </LanguageProvider>
  );
};

export default LandingPage;
