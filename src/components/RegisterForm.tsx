import React, { useState, forwardRef } from "react";
import { Check, Shield, Flame, Mail, Award, Sparkles, User, Building } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface RegisterFormProps {
  onSuccess: () => void;
}

export const RegisterForm = forwardRef<HTMLDivElement, RegisterFormProps>(({ onSuccess }, ref) => {
  const [selectedPlan, setSelectedPlan] = useState<"lite" | "premium" | "enterprise">("premium");
  
  // Registration Form states
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [listSize, setListSize] = useState("1000-5000");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName) return;
    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onSuccess();
    }, 1200);
  };

  const plans = [
    {
      id: "lite",
      name: "Lite",
      subtitle: "Für Gründer & Einzelunternehmer",
      price: "19",
      oldPrice: "39",
      features: [
        "Bis zu 1.000 Kontakte",
        "E-Mail-Newsletter-Tool",
        "Basic Tagging-System",
        "Deutscher E-Mail Support",
        "100% DSGVO-konform",
      ],
      highlight: false,
    },
    {
      id: "premium",
      name: "Premium",
      subtitle: "Die Komplettlösung für Wachstum",
      price: "49",
      oldPrice: "99",
      features: [
        "Bis zu 10.000 Kontakte",
        "Vollständige Automationen",
        "Unbegrenzt SMS-Marketing",
        "Patentiertes Tag-System",
        "Premium Live-Chat Support",
        "Landingpage-Builder inkl.",
      ],
      highlight: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      subtitle: "Für Großunternehmen & Agenturen",
      price: "99",
      oldPrice: "199",
      features: [
        "Unbegrenzte Kontakte",
        "Dedicated Mail-IP Server",
        "VIP Support & Telefon-Hilfe",
        "Erweiterte Analytics & Reports",
        "White-Label Integrationen",
        "Custom API-Zugänge",
      ],
      highlight: false,
    },
  ];

  return (
    <section ref={ref} id="register" className="py-20 bg-neutral-900 text-white relative border-b border-neutral-950 overflow-hidden">
      
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#f2a900]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Wählen Sie Ihren passenden <span className="text-[#f2a900]">KlickTipp Tarif</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 font-medium">
            Finden Sie das perfekte Paket für Ihr Unternehmen. Jederzeit flexibel kündbar.
          </p>
        </div>

        {/* Plan Cards & Lead Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Plan Selector Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id as any)}
                className={`rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between cursor-pointer relative ${
                  selectedPlan === plan.id
                    ? "bg-neutral-800/90 border-[#f2a900] shadow-xl shadow-amber-500/5 translate-y-[-4px]"
                    : "bg-neutral-900 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/40"
                }`}
              >
                {/* Highlight Badge */}
                {plan.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#f2a900] text-neutral-950 font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-400 shadow-lg">
                    Empfohlen
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-white">{plan.name}</h3>
                    <p className="text-[10px] text-neutral-400 leading-tight mt-0.5">{plan.subtitle}</p>
                  </div>

                  {/* Pricing Box */}
                  <div className="pt-2">
                    <span className="text-xs text-neutral-500 line-through font-mono font-semibold block">
                      {plan.oldPrice}€ / Monat
                    </span>
                    <div className="flex items-baseline gap-1 text-white font-black text-3xl font-mono">
                      {plan.price}€
                      <span className="text-xs font-bold text-neutral-400">/ Mon.</span>
                    </div>
                  </div>

                  {/* Features Bullet List */}
                  <ul className="space-y-2 pt-2 text-[11px] text-neutral-300 font-medium border-t border-neutral-800/80">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#f2a900] mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <div className={`w-full text-center py-2 rounded-lg text-xs font-extrabold border transition-all ${
                    selectedPlan === plan.id
                      ? "bg-[#f2a900] text-neutral-950 border-[#dca400] shadow shadow-amber-500/10"
                      : "bg-transparent text-neutral-400 border-neutral-800 hover:border-neutral-700"
                  }`}>
                    {selectedPlan === plan.id ? "Ausgewählt" : "Auswählen"}
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Lead Form Panel */}
          <div className="lg:col-span-5 bg-neutral-800/70 border border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-0 right-0 p-3">
              <Shield className="w-5 h-5 text-emerald-500/80" />
            </div>

            <div className="space-y-6">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/10">
                  Schritt 2/2
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Registrierung abschließen
                </h3>
                <p className="text-xs text-neutral-400 font-medium leading-relaxed">
                  Tragen Sie Ihre Daten ein, um das Paket <strong className="text-white">KlickTipp {selectedPlan.toUpperCase()}</strong> zum Preis von <strong className="text-amber-400">{selectedPlan === "lite" ? "19€" : selectedPlan === "premium" ? "49€" : "99€"} / Monat</strong> freizuschalten.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/60 p-6 rounded-xl text-center space-y-3 animate-pulse">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-base">Vielen Dank für Ihre Anmeldung!</h4>
                  <p className="text-xs text-neutral-300 font-medium leading-relaxed">
                    Ihr KlickTipp Account wurde erfolgreich erstellt. Wir haben Ihnen eine Bestätigungs-E-Mail gesendet. Viel Erfolg beim Automatisieren!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* First Name input */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5">Vorname (Ansprechpartner)</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full text-xs sm:text-sm bg-neutral-900 border border-neutral-700/65 rounded-xl pl-9 pr-4 py-3 text-white placeholder-neutral-500 focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                        placeholder="Z.B. Andreas"
                      />
                    </div>
                  </div>

                  {/* Email input */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5">E-Mail Adresse</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs sm:text-sm bg-neutral-900 border border-neutral-700/65 rounded-xl pl-9 pr-4 py-3 text-white placeholder-neutral-500 focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                        placeholder="Z.B. name@unternehmen.de"
                      />
                    </div>
                  </div>

                  {/* List size selector */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5">Aktuelle E-Mail-Listengröße</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                      <select
                        value={listSize}
                        onChange={(e) => setListSize(e.target.value)}
                        className="w-full text-xs sm:text-sm bg-neutral-900 border border-neutral-700/65 rounded-xl pl-9 pr-4 py-3 text-white appearance-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                      >
                        <option value="0-1000">Noch keine Liste / Bis 1.000 Kontakte</option>
                        <option value="1000-5000">1.000 - 5.000 Kontakte</option>
                        <option value="5000-10000">5.000 - 10.000 Kontakte</option>
                        <option value="over-10000">Über 10.000 Kontakte</option>
                      </select>
                    </div>
                  </div>

                  {/* Submission CTA Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 disabled:bg-neutral-700 font-black text-base py-4 rounded-xl shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 transition-all duration-200 text-center flex items-center justify-center gap-2 cursor-pointer mt-2 animate-btn-pulse"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full border-2 border-neutral-950 border-t-transparent animate-spin"></span>
                        Wird verarbeitet...
                      </span>
                    ) : (
                      <>
                        Jetzt KlickTipp kennenlernen
                        <Sparkles className="w-4 h-4 text-neutral-950" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* GDPR Trust reassurance */}
            <div className="text-center text-[9px] text-neutral-500 font-medium mt-6">
              Ihre Daten werden sicher und verschlüsselt nach den Richtlinien der DSGVO verarbeitet. Kein Risiko, monatlich kündbar.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
});

RegisterForm.displayName = "RegisterForm";
