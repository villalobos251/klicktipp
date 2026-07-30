import { Mail, MessageSquare, Workflow, Layout, Sparkles, Send } from "lucide-react";

interface FeaturesProps {
  onCtaClick: () => void;
}

export default function Features({ onCtaClick }: FeaturesProps) {
  return (
    <section id="functions" className="py-16 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
            Die wichtigsten Funktionen im Überblick
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 font-medium max-w-xl mx-auto">
            Alles, was Sie für professionelles E-Mail-Marketing brauchen
          </p>
        </div>

        {/* 3-Column Grid Layout: Features Left, Central Image (IMAGE PLACEHOLDER 2), Features Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-10">
          
          {/* Left Features Column */}
          <div className="md:col-span-4 space-y-8 text-center md:text-right">
            
            {/* Feature 1 */}
            <div className="space-y-2.5">
              <div className="flex justify-center md:justify-end">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                  <Mail className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-lg text-neutral-900">
                E-Mail-Newsletter-Tool
              </h3>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed max-w-sm mx-auto md:mr-0">
                Erstellen und versenden Sie ansprechende Newsletter mit wenigen Klicks.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-2.5">
              <div className="flex justify-center md:justify-end">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                  <MessageSquare className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-lg text-neutral-900">
                SMS-Marketing
              </h3>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed max-w-sm mx-auto md:mr-0">
                Erreichen Sie Ihre Zielgruppe auch per SMS – direkt und persönlich.
              </p>
            </div>

          </div>

          {/* Center Image Column (Mario Wolosz presentation) */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="w-full max-w-[280px] sm:max-w-[300px] bg-white rounded-2xl border border-neutral-200 p-3 shadow-md hover:border-[#f2a900] transition-colors">
              <img
                src="/features-image.webp"
                alt="KlickTipp - Die wichtigsten Funktionen"
                className="rounded-xl w-full object-cover aspect-square shadow-inner"
                width={500}
                height={500}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Image only */}
            </div>
          </div>

          {/* Right Features Column */}
          <div className="md:col-span-4 space-y-8 text-center md:text-left">
            
            {/* Feature 3 */}
            <div className="space-y-2.5">
              <div className="flex justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                  <Workflow className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-lg text-neutral-900">
                Marketing-Automation
              </h3>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed max-w-sm mx-auto md:ml-0">
                Automatisieren Sie Kampagnen und sparen Sie wertvolle Zeit.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="space-y-2.5">
              <div className="flex justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                  <Layout className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-lg text-neutral-900">
                Landingpage-Builder
              </h3>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed max-w-sm mx-auto md:ml-0">
                Erstellen Sie professionelle Landingpages ohne Programmierkenntnisse.
              </p>
            </div>

          </div>

        </div>

        {/* Big Yellow-Amber Centered CTA Button matching the image */}
        <div className="text-center pt-2">
          <button
            id="features-register-cta-btn"
            onClick={onCtaClick}
            className="bg-[#f2a900] hover:bg-[#e09c00] text-neutral-950 font-black text-sm uppercase tracking-wider px-10 py-3.5 rounded shadow-md transition-all duration-200 cursor-pointer inline-flex items-center gap-2 animate-btn-pulse"
          >
            Jetzt KlickTipp kennenlernen
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* New Audience / Target Section */}
        <div className="mt-16 pt-16 border-t border-neutral-200 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
              Für wen eignet sich KlickTipp?
            </h3>
          </div>

          {/* Grid of Targets with checkmarks */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              "Coaches",
              "Berater",
              "Online-Unternehmer",
              "Agenturen",
              "E-Commerce",
              "Dienstleister",
              "Unternehmen jeder Größe"
            ].map((audience, i) => (
              <div 
                key={i} 
                className={`bg-white border border-neutral-200/60 rounded-xl p-4 flex items-center gap-3 shadow-xs hover:border-[#f2a900]/50 transition-all duration-200 ${
                  i === 6 ? "col-span-2 md:col-span-2" : ""
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <span className="font-bold text-sm">✔</span>
                </div>
                <span className="font-bold text-neutral-800 text-sm sm:text-base">{audience}</span>
              </div>
            ))}
          </div>

          {/* Informational Text */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200 shadow-xs space-y-4 text-center">
            <p className="text-neutral-700 font-semibold text-sm sm:text-base leading-relaxed">
              Wenn Du Dein E-Mail-Marketing professioneller organisieren möchtest, lohnt sich ein genauer Blick auf die Möglichkeiten.
            </p>
            <p className="text-neutral-900 font-extrabold text-base sm:text-lg">
              Entdecke jetzt alle Funktionen von KlickTipp.
            </p>
            <p className="text-neutral-600 text-sm leading-relaxed max-w-2xl mx-auto">
              Erfahre, wie die Plattform Unternehmen dabei unterstützt, Newsletter, Marketing-Automationen und Kontaktmanagement effizient in einer einzigen Lösung zu verbinden.
            </p>

            {/* Custom Audience CTA Button */}
            <div className="pt-4">
              <button
                id="audience-discover-cta-btn"
                onClick={onCtaClick}
                className="bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 font-black text-sm uppercase tracking-wider px-10 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer inline-flex items-center gap-2 animate-btn-pulse"
              >
                Jetzt KlickTipp kennenlernen
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
