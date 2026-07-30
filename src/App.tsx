import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FunnelAnimation from "./components/FunnelAnimation";
import Features from "./components/Features";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  const OFFICIAL_URL = "https://www.digistore24.com/redir/38219/brunovillas/";

  const handleCtaClick = () => {
    window.open(OFFICIAL_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-white text-neutral-800 flex flex-col font-sans selection:bg-amber-200 selection:text-neutral-900">
      
      {/* Header */}
      <Header onCtaClick={handleCtaClick} />

      {/* Main Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero 
          onCtaClick={handleCtaClick} 
        />

        {/* Funnel Animation Section */}
        <FunnelAnimation />

        {/* Features Section */}
        <Features onCtaClick={handleCtaClick} />

        {/* Benefits Section */}
        <Benefits onCtaClick={handleCtaClick} />

        {/* Testimonials Section */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

