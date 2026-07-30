import { useState } from "react";
import { ArrowRight, Shield, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onCtaClick: () => void;
}

export default function Header({ onCtaClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Main Header */}
      <header 
        id="main-navigation" 
        className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-neutral-100 z-40 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 sm:py-3">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  <path d="M20 14v4"/>
                  <path d="M20 22v.01"/>
                </svg>
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
                KlickTipp
              </span>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                id="header-cta-desktop"
                onClick={onCtaClick}
                className="bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 px-5 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 transition-all duration-200 flex items-center gap-2 cursor-pointer animate-btn-pulse"
              >
                Jetzt KlickTipp kennenlernen
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden items-center gap-3">
              <button 
                id="header-cta-mobile-mini"
                onClick={onCtaClick}
                className="bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-md cursor-pointer animate-btn-pulse"
              >
                Jetzt KlickTipp kennenlernen
              </button>
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-neutral-600 hover:text-neutral-900 rounded-lg hover:bg-neutral-50 transition-colors"
                aria-label="Menü öffnen"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-neutral-100 bg-white overflow-hidden shadow-inner"
            >
              <div className="px-4 pt-3 pb-6 space-y-2 flex flex-col">
                <button 
                  id="mobile-nav-functions"
                  onClick={() => scrollToSection("functions")} 
                  className="text-left py-2.5 px-3 rounded-lg text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f2a900] transition-colors"
                >
                  Funktionen
                </button>
                <button 
                  id="mobile-nav-benefits"
                  onClick={() => scrollToSection("benefits")} 
                  className="text-left py-2.5 px-3 rounded-lg text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f2a900] transition-colors"
                >
                  Vorteile
                </button>
                <button 
                  id="mobile-nav-testimonials"
                  onClick={() => scrollToSection("testimonials")} 
                  className="text-left py-2.5 px-3 rounded-lg text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f2a900] transition-colors"
                >
                  Erfahrungen
                </button>
                <button 
                  id="mobile-nav-faq"
                  onClick={() => scrollToSection("faq")} 
                  className="text-left py-2.5 px-3 rounded-lg text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f2a900] transition-colors"
                >
                  FAQ
                </button>
                <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3 px-3">
                  <div className="flex items-center gap-2 text-xs text-amber-600 font-medium">
                    <Shield className="w-4 h-4 text-[#f2a900]" />
                    DSGVO-konform & Deutscher Support
                  </div>
                  <button 
                    id="mobile-nav-cta"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onCtaClick();
                    }}
                    className="w-full bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 text-center py-3 rounded-xl font-bold shadow-lg shadow-amber-500/10 cursor-pointer animate-btn-pulse"
                  >
                    Jetzt KlickTipp kennenlernen
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
