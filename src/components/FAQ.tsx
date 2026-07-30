import { useState } from "react";
import { Plus, Minus, HelpCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const faqs = [
    {
      id: "faq-1",
      question: "Ist KlickTipp DSGVO-konform?",
      answer: "Ja, zu 100%! KlickTipp ist ein deutsches Produkt mit Server-Standorten ausschließlich in Deutschland und Europa. Wir stellen standardmäßig rechtssichere Double-Opt-In-Verfahren, transparente Auftragsverarbeitungsverträge (AV-Verträge) und lückenlose Löschprotokolle zur Verfügung. Mit uns betreiben Sie Ihr E-Mail-Marketing rechtssicher nach allen europäischen Vorgaben.",
    },
    {
      id: "faq-2",
      question: "Kann ich KlickTipp auch als Anfänger nutzen?",
      answer: "Absolut. Unser intuitiver Drag-and-Drop-Workflow wurde speziell dafür entwickelt, dass auch Einsteiger ohne Programmierkenntnisse in wenigen Minuten verkaufsstarke Newsletter, Formulare und vollautomatisierte Kampagnen erstellen können. Zudem unterstützen wir Sie mit detaillierten deutschen Anleitungen, Webinaren und Beispielen.",
    },
    {
      id: "faq-3",
      question: "Gibt es einen deutschen Support?",
      answer: "Ja! Einer der größten Vorteile von KlickTipp ist unser erstklassiger, deutschsprachiger Kundenservice. Unser Support-Team sitzt in Deutschland und hilft Ihnen bei allen technischen Fragen, beim Listen-Import oder beim Erstellen Ihrer ersten Kampagne rasch und unkompliziert per E-Mail, Chat oder in Live-Webinaren.",
    },
    {
      id: "faq-4",
      question: "Welche Pakete gibt es?",
      answer: "Wir bieten flexible Tarife für jede Unternehmensgröße – von kleinen Gründer-Paketen mit Basis-Funktionen bis hin zu Enterprise-Lösungen für maximale Kontakte und SMS-Marketing. Sichern Sie sich am besten jetzt den aktuellen Aktionspreis, der nur für kurze Zeit freigeschaltet ist!",
    },
    {
      id: "faq-5",
      question: "Kann ich meine bestehenden Kontakte importieren?",
      answer: "Selbstverständlich. Sie können Ihre bestehenden Abonnenten-Listen ganz einfach über gängige Dateiformate wie CSV oder Excel in KlickTipp importieren. Unser Import-Assistent hilft Ihnen dabei, die Kontakte direkt mit den passenden Tags (Kategorien) zu versehen, damit Ihre Automationen von Tag eins an nahtlos funktionieren.",
    },
  ];

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-white border-b border-neutral-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5 text-[#f2a900]" />
            <span>Support & Fragen</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Häufig gestellte Fragen zu KlickTipp
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 font-medium">
            Alles, was Sie vor dem Start über Funktionen, DSGVO und unseren Support wissen sollten.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? "bg-neutral-50/80 border-[#f2a900]/50 shadow-sm shadow-amber-500/5" 
                    : "bg-white border-neutral-200/60 hover:border-neutral-300"
                }`}
              >
                {/* Header Button */}
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-extrabold text-neutral-900 text-base sm:text-lg cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <div className={`p-1 rounded-lg shrink-0 transition-all duration-200 ${
                    isOpen ? "bg-[#f2a900] text-neutral-950" : "bg-neutral-100 text-neutral-600"
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-neutral-600 leading-relaxed font-medium border-t border-neutral-100/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
