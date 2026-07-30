import { Star, Shield, ArrowRight, Check, Award, Lock, FileText, BadgeHelp } from "lucide-react";

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section id="hero" className="relative bg-[#fffdf6] text-neutral-800 pt-10 pb-16 px-4 text-center overflow-hidden border-b border-neutral-100">
      {/* Decorative top pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        
        {/* Top Trademark Name */}
        <div className="space-y-1">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 drop-shadow-sm font-sans">
            KlickTipp®
          </h2>
          {/* 5 Stars */}
          <div className="flex justify-center items-center gap-1.5 py-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        {/* Question Banner */}
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900 max-w-4xl mx-auto leading-tight">
          Mehr aus Deinem E-Mail-Marketing herausholen – mit einer Plattform, die Automatisierung einfach macht.
        </h1>

        {/* Informative Lead text */}
        <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
          Ob Newsletter, automatisierte Kampagnen oder intelligentes Kontaktmanagement – entdecke, warum sich immer mehr Unternehmen, Coaches und Online-Marketer für KlickTipp entscheiden, um ihre Marketingprozesse effizienter zu gestalten.
        </p>

        {/* Center Main Product Image */}
        <div className="relative max-w-4xl mx-auto py-6 sm:py-8 px-4 sm:px-6">
          
          {/* MAIN IMAGE OF THE PRODUCT (KlickTipp Dashboard representation) */}
          <div className="bg-white rounded-2xl p-1.5 sm:p-2.5 shadow-2xl relative border border-neutral-100 overflow-hidden flex justify-center items-center">
            <img
              src="/hero-image.png"
              alt="KlickTipp Software Bundle and Dashboard"
              className="rounded-xl w-full h-auto block object-contain max-h-[550px] shadow-sm"
              loading="eager"
              // @ts-ignore
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Second Big CTA Button */}
        <div className="pt-2">
          <button
            id="visit-official-website-cta-2"
            onClick={onCtaClick}
            className="w-full sm:w-auto bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 font-black text-xl sm:text-2xl px-12 py-5 rounded-full shadow-2xl hover:shadow-amber-500/30 transition-all duration-200 transform hover:-translate-y-0.5 inline-flex items-center justify-center gap-3 border-2 border-white/30 cursor-pointer animate-btn-pulse"
          >
            Jetzt KlickTipp kennenlernen
          </button>
        </div>

        {/* Detailed Marketing Copy Section */}
        <div className="max-w-3xl mx-auto text-left bg-white rounded-2xl p-6 sm:p-10 border border-neutral-100 shadow-sm mt-12 space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            E-Mail-Marketing ist mehr als nur Newsletter versenden.
          </h3>
          
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            Wer langfristige Kundenbeziehungen aufbauen möchte, braucht eine Lösung, die Kontakte organisiert, automatisierte Abläufe ermöglicht und relevante Inhalte zur richtigen Zeit versendet.
          </p>

          <p className="text-[#f2a900] font-extrabold text-sm sm:text-base leading-relaxed">
            Genau dafür wurde KlickTipp entwickelt.
          </p>

          <div className="space-y-3">
            <p className="font-semibold text-neutral-800 text-sm sm:text-base">
              Die Plattform unterstützt Unternehmen dabei:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-neutral-700 text-sm sm:text-base">
              {[
                "professionelle Newsletter zu erstellen",
                "Marketing-Automationen einzurichten",
                "Kontakte intelligent zu segmentieren",
                "Kampagnen gezielt auszuwerten",
                "Marketingprozesse effizient zu organisieren"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-neutral-500 text-xs sm:text-sm italic">
            Dabei stehen Benutzerfreundlichkeit, Datenschutz und moderne Automatisierung im Mittelpunkt.
          </p>

          <div className="pt-4 border-t border-neutral-100 space-y-4">
            <h4 className="text-lg font-bold text-neutral-900 tracking-tight">
              Warum informieren sich so viele Unternehmen über KlickTipp?
            </h4>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Weil erfolgreiches E-Mail-Marketing heute mehr erfordert als das reine Versenden von E-Mails.
            </p>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Mit den passenden Automationen lassen sich wiederkehrende Prozesse vereinfachen, Zielgruppen gezielter ansprechen und Marketingmaßnahmen besser strukturieren.
            </p>
            <p className="font-semibold text-neutral-800 text-sm sm:text-base">
              KlickTipp kombiniert diese Funktionen in einer zentralen Plattform.
            </p>
          </div>
        </div>

        {/* Row of 5 Certification Seals circles beneath the main content */}
        <div className="pt-10 pb-4">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8">
            
            {/* Seal 1 */}
            <div className="flex flex-col items-center space-y-1.5 w-24 sm:w-28 text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-neutral-800 border-4 border-[#f2a900] flex items-center justify-center shadow-md">
                <Shield className="w-7 sm:w-8 h-7 sm:h-8 text-[#f2a900]" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold leading-tight text-neutral-700 uppercase">DSGVO KONFORM</span>
            </div>

            {/* Seal 2 */}
            <div className="flex flex-col items-center space-y-1.5 w-24 sm:w-28 text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-neutral-800 border-4 border-[#f2a900] flex items-center justify-center shadow-md">
                <Award className="w-7 sm:w-8 h-7 sm:h-8 text-[#f2a900]" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold leading-tight text-neutral-700 uppercase">MADE IN GERMANY</span>
            </div>

            {/* Seal 3 */}
            <div className="flex flex-col items-center space-y-1.5 w-24 sm:w-28 text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-neutral-800 border-4 border-[#f2a900] flex items-center justify-center shadow-md">
                <Check className="w-7 sm:w-8 h-7 sm:h-8 text-[#f2a900]" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold leading-tight text-neutral-700 uppercase">100% ZUVERLÄSSIG</span>
            </div>

            {/* Seal 4 */}
            <div className="flex flex-col items-center space-y-1.5 w-24 sm:w-28 text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-neutral-800 border-4 border-[#f2a900] flex items-center justify-center shadow-md">
                <BadgeHelp className="w-7 sm:w-8 h-7 sm:h-8 text-[#f2a900]" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold leading-tight text-neutral-700 uppercase">DEUTSCHER SUPPORT</span>
            </div>

            {/* Seal 5 */}
            <div className="flex flex-col items-center space-y-1.5 w-24 sm:w-28 text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-neutral-800 border-4 border-[#f2a900] flex items-center justify-center shadow-md">
                <Lock className="w-7 sm:w-8 h-7 sm:h-8 text-[#f2a900]" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold leading-tight text-neutral-700 uppercase">SSL GESCHÜTZT</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
