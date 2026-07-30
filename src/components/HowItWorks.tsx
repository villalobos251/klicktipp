import { CheckCircle2, UserPlus, FileText, Settings2, LineChart, ArrowRight } from "lucide-react";

interface HowItWorksProps {
  onCtaClick: () => void;
}

export default function HowItWorks({ onCtaClick }: HowItWorksProps) {
  const steps = [
    {
      number: 1,
      title: "Paket wählen",
      description: "Registrieren Sie sich einfach kostenlos und wählen Sie Ihr perfekt passendes KlickTipp Paket.",
      icon: UserPlus,
      badgeColor: "bg-amber-50 text-amber-700 border-amber-100",
    },
    {
      number: 2,
      title: "Kontakte importieren",
      description: "Erstellen Sie Ihre erste E-Mail-Liste und importieren Sie Ihre bestehenden Kontakte im Handumdrehen.",
      icon: FileText,
      badgeColor: "bg-amber-100/50 text-amber-900 border-amber-200/50",
    },
    {
      number: 3,
      title: "Automation einrichten",
      description: "Nutzen Sie die intuitive Marketing-Automation, um vollkommen personalisierte Kampagnen zu erstellen.",
      icon: Settings2,
      badgeColor: "bg-amber-50 text-amber-700 border-amber-100",
    },
    {
      number: 4,
      title: "Ergebnisse optimieren",
      description: "Analysieren Sie Ihre Ergebnisse im Dashboard und optimieren Sie Ihre Strategie für maximale Gewinne.",
      icon: LineChart,
      badgeColor: "bg-amber-100/50 text-amber-900 border-amber-200/50",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
            Schritt-für-Schritt Anleitung
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            So funktioniert KlickTipp
          </h2>
          <p className="text-lg text-neutral-600 font-medium">
            Schritt für Schritt zu Ihrer ersten voll automatisierten und hochprofitablen Marketing-Kampagne.
          </p>
        </div>

        {/* Funnel Graphic */}
        <div className="flex justify-center mb-12">
          <img src="/funnel.png" alt="E-Mail Marketing Funnel" className="w-full max-w-lg object-contain drop-shadow-xl" />
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-neutral-100 z-0"></div>

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                id={`how-step-${step.number}`}
                className="bg-white rounded-2xl border border-neutral-200/40 p-6 flex flex-col justify-between items-center text-center gap-6 relative z-10 hover:border-neutral-200 transition-colors shadow-sm"
              >
                {/* Number Badge */}
                <div className="absolute top-4 left-4 w-6 h-6 rounded-full bg-neutral-900 text-white font-extrabold text-xs flex items-center justify-center font-mono shadow-md">
                  {step.number}
                </div>

                <div className="space-y-4">
                  {/* Icon Container */}
                  <div className={`p-4 rounded-full border flex items-center justify-center w-14 h-14 mx-auto shadow-sm ${step.badgeColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-extrabold text-neutral-900 text-base sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 font-semibold leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Fertig</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Prompt */}
        <div className="mt-16 text-center">
          <button
            id="howitworks-cta-action"
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 font-extrabold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 transition-all duration-200 cursor-pointer animate-btn-pulse"
          >
            Jetzt KlickTipp kennenlernen
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
