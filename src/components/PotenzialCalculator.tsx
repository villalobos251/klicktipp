import { useState } from "react";
import { Calculator, Sparkles, TrendingUp, HelpCircle, ArrowRight } from "lucide-react";

interface CalculatorProps {
  onCtaClick: () => void;
}

export default function PotenzialCalculator({ onCtaClick }: CalculatorProps) {
  const [visitors, setVisitors] = useState(5000);
  const [price, setPrice] = useState(49);
  const [convRate, setConvRate] = useState(3.5); // Standard email campaign purchase rate

  // Math equations
  const standardLeadCapture = 0.012; // 1.2% standard forms
  const klickTippLeadCapture = 0.048; // 4.8% optimized tag-based landing page

  const standardLeads = Math.round(visitors * standardLeadCapture);
  const klickTippLeads = Math.round(visitors * klickTippLeadCapture);
  const additionalLeads = klickTippLeads - standardLeads;

  // Assume 5% of captured leads convert to buyer after follow-up sequence
  const purchaseRate = convRate / 100;
  const standardRevenue = Math.round(standardLeads * purchaseRate * price);
  const klickTippRevenue = Math.round(klickTippLeads * purchaseRate * price);
  const addedRevenue = klickTippRevenue - standardRevenue;

  return (
    <section id="calculator" className="py-20 bg-white border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
            E-Mail-Marketing ROI Rechner
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Berechnen Sie Ihr KlickTipp Potenzial
          </h2>
          <p className="text-lg text-neutral-600 font-medium">
            Sehen Sie selbst, wie viel zusätzlicher Umsatz durch optimierte Lead-Gewinnung und automatisierte Kampagnen in Ihrem Business steckt.
          </p>
        </div>

        {/* Interactive Layout Box */}
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200/50 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Inputs Column */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-5 h-5 text-[#f2a900]" />
                <h3 className="font-extrabold text-lg text-neutral-900">Ihre Business-Kennzahlen</h3>
              </div>

              {/* Slider 1: Website Visitors */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-neutral-600">Monatliche Website-Besucher:</span>
                  <span className="text-neutral-900 font-mono font-bold bg-white px-2 py-0.5 rounded border border-neutral-200 shadow-sm">
                    {visitors.toLocaleString("de-DE")}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={visitors}
                  onChange={(e) => setVisitors(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#f2a900]"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-bold">
                  <span>500</span>
                  <span>25.000</span>
                  <span>50.000</span>
                </div>
              </div>

              {/* Slider 2: Product Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-neutral-600">Durchschnittlicher Produktpreis / CLV:</span>
                  <span className="text-neutral-900 font-mono font-bold bg-white px-2 py-0.5 rounded border border-neutral-200 shadow-sm">
                    {price} €
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#f2a900]"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-bold">
                  <span>10 €</span>
                  <span>500 €</span>
                  <span>1.000 €</span>
                </div>
              </div>

              {/* Slider 3: Campaign Conversion Rate */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-neutral-600">Kauf-Conversion der E-Mail-Kampagne:</span>
                  <span className="text-neutral-900 font-mono font-bold bg-white px-2 py-0.5 rounded border border-neutral-200 shadow-sm">
                    {convRate} %
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="15"
                  step="0.5"
                  value={convRate}
                  onChange={(e) => setConvRate(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#f2a900]"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-bold">
                  <span>0.5% (Niedrig)</span>
                  <span>5.0% (Durchschnitt)</span>
                  <span>15.0% (Sehr hoch)</span>
                </div>
              </div>
            </div>

            {/* Explanatory text */}
            <div className="text-xs text-neutral-500 bg-white p-3.5 rounded-xl border border-neutral-200/60 leading-relaxed font-medium">
              *Unser Berechnungsmodell vergleicht Standard-E-Mail-Anmeldeformulare (1.2% Lead-Eintragungsrate) mit für Conversion optimierten KlickTipp Smart-Landingpages (4.8% durchschnittliche Lead-Eintragungsrate). Dies sind unverbindliche Modellrechnungen. Die tatsächlichen Conversion-Raten und Umsätze können je nach Angebot, Kampagnen-Qualität, Branche und Zielgruppe abweichen.
            </div>
          </div>

          {/* Outputs Column */}
          <div className="lg:col-span-6 bg-neutral-900 rounded-xl text-white p-6 sm:p-8 flex flex-col justify-between border border-neutral-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2a900]/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Das KlickTipp Ergebnis</span>
                <span className="text-[10px] bg-[#f2a900]/20 text-amber-400 font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +300% mehr Leads
                </span>
              </div>

              {/* Output row 1: Lead capture comparison */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-neutral-800/50 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Ohne KlickTipp</span>
                  <div className="text-xl font-black text-neutral-300 font-mono">{standardLeads}</div>
                  <span className="text-[10px] text-neutral-500 block font-medium">Leads / Monat</span>
                </div>

                <div className="p-3.5 bg-amber-500/15 rounded-xl border border-amber-500/20 space-y-1">
                  <span className="text-[9px] font-bold text-amber-400 uppercase tracking-widest">Mit KlickTipp</span>
                  <div className="text-xl font-black text-white font-mono">{klickTippLeads}</div>
                  <span className="text-[10px] text-amber-200 block font-medium">Leads / Monat</span>
                </div>
              </div>

              {/* Main revenue gain */}
              <div className="bg-neutral-800/40 border border-neutral-800 p-5 rounded-xl space-y-2">
                <span className="text-xs font-bold text-neutral-400 block uppercase tracking-widest">Zusätzlicher Umsatz pro Monat</span>
                <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#f2a900] to-amber-300 font-mono leading-none">
                  + {addedRevenue.toLocaleString("de-DE")} €
                </div>
                <p className="text-[11px] text-neutral-400 font-medium leading-relaxed pt-1">
                  Durch das Gewinnen von <strong className="text-white font-bold">{additionalLeads} zusätzlichen Leads</strong> und automatisiertem E-Mail-Follow-up.
                </p>
              </div>
            </div>

            {/* Bottom Call-to-Action inside calculator card */}
            <div className="pt-6 border-t border-neutral-800/80 mt-6 space-y-4">
              <button
                id="calculator-cta-action"
                onClick={onCtaClick}
                className="w-full bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 font-black text-base py-3.5 rounded-xl shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 transition-all duration-200 text-center flex items-center justify-center gap-2 cursor-pointer animate-btn-pulse"
              >
                Jetzt KlickTipp kennenlernen
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-center text-[10px] text-neutral-500 font-medium">
                Vollständig unverbindlich testen • DSGVO-konform • Deutscher Support
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
