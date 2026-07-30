import { Check } from "lucide-react";

interface BenefitsProps {
  onCtaClick: () => void;
}

export default function Benefits({ onCtaClick }: BenefitsProps) {
  const benefits = [
    {
      id: "benefit-1",
      title: "Einfaches Tool für Newsletter und Automation",
      description: "Auch für Anfänger bestens geeignet - starten Sie in unter 5 Minuten ohne Stress.",
    },
    {
      id: "benefit-2",
      title: "Vertrauen automatisieren",
      description: "Bauen Sie eine vollautomatische Kundenbeziehung auf, die Vertrauen schafft und 24/7 Verkäufe generiert.",
    },
    {
      id: "benefit-3",
      title: "Wissen monetarisieren",
      description: "Verwandeln Sie Ihre Kontakte in treue Fans und zahlende Kunden mit gezielten E-Mail-Kursen.",
    },
  ];

  return (
    <section id="benefits" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Eyebrow and Header */}
        <div className="space-y-2 mb-12">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-neutral-800 block">
            REICHWEITE AUTOMATISCH VERGRÖSSERN
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Ihre Vorteile mit KlickTipp
          </h2>
        </div>

        {/* 3-Column Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-5xl mx-auto">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-[#fdfdfd] rounded-lg border border-neutral-200 p-6 flex flex-col justify-between text-left shadow-sm hover:shadow transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#f2a900] flex items-center justify-center text-neutral-950 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 leading-tight">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 font-medium leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Big Yellow-Amber Centered CTA Button matching the image */}
        <div className="text-center pt-2">
          <button
            id="benefits-more-cta-btn"
            onClick={onCtaClick}
            className="bg-[#f2a900] hover:bg-[#e09c00] text-neutral-950 font-black text-sm uppercase tracking-wider px-10 py-3.5 rounded shadow-md transition-all duration-200 cursor-pointer animate-btn-pulse"
          >
            Jetzt KlickTipp kennenlernen
          </button>
        </div>

      </div>
    </section>
  );
}
