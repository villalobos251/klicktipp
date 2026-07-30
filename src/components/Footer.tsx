import React, { useState } from "react";
import { Shield, Sparkles, X, Check, Mail, Phone, MapPin, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | "contact" | "impressum" | null>(null);

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail || !contactMsg) return;
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setContactName("");
        setContactEmail("");
        setContactMsg("");
        setActiveModal(null);
      }, 3000);
    }, 1500);
  };

  return (
    <>
      <footer id="footer" className="bg-neutral-900 text-neutral-400 pt-16 pb-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Top disclaimer row */}
          <div className="bg-neutral-800/40 rounded-2xl border border-neutral-800 p-6 sm:p-8 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#f2a900]" />
              Wichtige Informationen
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-medium">
              Die genannten Erfahrungen und Ergebnisse basieren auf individuellen Nutzerberichten und können variieren. KlickTipp ist ein Werkzeug, das bei richtiger Anwendung helfen kann, Ihre Marketingziele zu erreichen. Wir garantieren keine bestimmten finanziellen Ergebnisse oder Quoten. Alle Preisangaben ohne Gewähr. Bitte beachten Sie die aktuellen Allgemeinen Geschäftsbedingungen (AGB) und Datenschutzbestimmungen auf der offiziellen Website.
            </p>
          </div>

          {/* Nav & Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-t border-neutral-800 pt-10">
            
            {/* Logo and Brand */}
            <div className="md:col-span-4 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    <path d="M20 14v4"/>
                    <path d="M20 22v.01"/>
                  </svg>
                </div>
                <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
                  KlickTipp
                </span>
              </div>
              <p className="text-xs text-neutral-500 font-medium">
                Smarte E-Mail- und SMS-Automation nach höchsten europäischen Sicherheitsstandards. Made in Germany.
              </p>
            </div>

            {/* Links removed as requested */}

          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
            <div className="space-y-1.5 text-center sm:text-left">
              <p className="font-medium">© 2026 - Alle Rechte vorbehalten. KlickTipp Landingpage-Demo.</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-neutral-500 font-bold">
                <button onClick={() => setActiveModal("privacy")} className="hover:text-white cursor-pointer transition-colors">Datenschutz</button>
                <button onClick={() => setActiveModal("terms")} className="hover:text-white cursor-pointer transition-colors">Nutzungsbedingungen</button>
                <button onClick={() => setActiveModal("impressum")} className="hover:text-white cursor-pointer transition-colors">Impressum</button>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* MODALS RENDER WITH ANIMATION */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-neutral-950/85 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-neutral-200 w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              
              {/* Header */}
              <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50">
                <h3 className="font-black text-neutral-900 text-lg sm:text-xl">
                  {activeModal === "privacy" && "Datenschutzrichtlinien"}
                  {activeModal === "terms" && "Nutzungsbedingungen"}
                  {activeModal === "contact" && "Kontakt & Support"}
                  {activeModal === "impressum" && "Impressum"}
                </h3>
                <button
                  id="modal-close-btn"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-5.5 h-5.5" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-6 overflow-y-auto space-y-4 text-sm text-neutral-600 leading-relaxed font-medium">
                {activeModal === "privacy" && (
                  <div className="space-y-4">
                    <p className="text-xs text-neutral-400 font-bold tracking-wider uppercase mb-2">Datenschutzerklärung für https://klicktipp.shopservice.online</p>
                    
                    <p className="font-bold text-neutral-800 mt-4">1. Datenschutz im Überblick</p>
                    <p>
                      Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir verarbeiten Ihre personenbezogenen Daten auf unserer Website <a href="https://klicktipp.shopservice.online" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">https://klicktipp.shopservice.online</a> in Übereinstimmung mit den anwendbaren gesetzlichen Datenschutzvorschriften, insbesondere der europäischen Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz (BDSG).
                    </p>

                    <p className="font-bold text-neutral-800 mt-4">2. Verantwortliche Stelle</p>
                    <p>
                      Verantwortlich für die Datenverarbeitung auf dieser Website ist Shopservice Online. Für Anfragen zum Datenschutz wenden Sie sich bitte an unseren Support unter support@shopservice.online.
                    </p>

                    <p className="font-bold text-neutral-800 mt-4">3. Datenerfassung und Zwecke der Datenverarbeitung</p>
                    <p>
                      <strong>a) Besuch der Website:</strong> Bei jedem Aufruf der Website erheben wir automatisch Server-Logfiles (IP-Adresse, Datum/Uhrzeit des Zugriffs, Browsertyp). Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zur Gewährleistung der Systemsicherheit und Website-Stabilität.
                    </p>
                    <p>
                      <strong>b) Kontakt- und Registrierungsformulare:</strong> Wenn Sie Daten (wie Name und E-Mail-Adresse) über unsere Online-Formulare eingeben, erfolgt dies auf freiwilliger Basis auf Grundlage Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO. Die Daten werden ausschließlich für den Versand von angeforderten Informationen und die Kommunikation mit Ihnen genutzt.
                    </p>

                    <p className="font-bold text-neutral-800 mt-4">4. Verwendung von Cookies</p>
                    <p>
                      Diese Website verwendet ausschließlich technisch notwendige Cookies, um die grundlegenden Funktionen der Seite bereitzustellen. Es werden keine Werbe-, Analyse- oder Tracking-Cookies von Drittanbietern eingesetzt. Sie können die Speicherung von Cookies in den Einstellungen Ihres Internet-Browsers blockieren oder einschränken.
                    </p>

                    <p className="font-bold text-neutral-800 mt-4">5. Weitergabe von Daten an Dritte</p>
                    <p>
                      Eine Weitergabe Ihrer persönlichen Daten an unbefugte Dritte erfolgt nicht. Dienstleister, die uns beim Betrieb der Plattform unterstützen, sind vertraglich streng an den Datenschutz gebunden.
                    </p>

                    <p className="font-bold text-neutral-800 mt-4">6. Ihre Rechte als betroffene Person</p>
                    <p>
                      Sie haben das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft, Empfänger und den Zweck der Datenverarbeitung (Art. 15 DSGVO). Zudem haben Sie das Recht auf Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) sowie auf Datenübertragbarkeit (Art. 20) und das Recht auf Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO).
                    </p>
                  </div>
                )}

                {activeModal === "terms" && (
                  <div className="space-y-4">
                    <p className="font-bold text-neutral-800">1. Geltungsbereich</p>
                    <p>
                      Diese Nutzungsbedingungen regeln die Verwendung unserer KlickTipp Informations- und Landingpage. Durch den Zugriff auf diese Seite erklären Sie sich mit den nachfolgenden Bedingungen einverstanden.
                    </p>
                    <p className="font-bold text-neutral-800">2. Haftungsbeschränkung</p>
                    <p>
                      Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Tarife, Ergebnisse oder Berichte übernehmen wir jedoch keine Gewährleistung.
                    </p>
                    <p className="font-bold text-neutral-800">3. Geistiges Eigentum</p>
                    <p>
                      Alle auf dieser Website veröffentlichten Texte, Bilder, Marken und Logos sind urheberrechtlich geschützt. Die Vervielfältigung oder Verbreitung bedarf der vorherigen schriftlichen Zustimmung.
                    </p>
                  </div>
                )}
                {activeModal === "impressum" && (
                  <div className="space-y-4">
                    <p className="font-bold text-neutral-800">Angaben gemäß § 5 TMG</p>
                    <p>
                      Shopservice Online<br />
                      Avenida Gualtar 810<br />
                      03572-010 São Paulo, SP<br />
                      Brasilien
                    </p>
                    <p className="font-bold text-neutral-800 mt-4">Kontakt</p>
                    <p>
                      E-Mail: support@shopservice.online
                    </p>
                  </div>
                )}
                {activeModal === "contact" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex flex-col items-center gap-1">
                        <Mail className="w-5 h-5 text-amber-600" />
                        <span className="text-xs font-bold text-neutral-800">E-Mail</span>
                        <span className="text-[10px] text-neutral-500 font-medium">support@klicktipp.de</span>
                      </div>
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex flex-col items-center gap-1">
                        <Phone className="w-5 h-5 text-amber-600" />
                        <span className="text-xs font-bold text-neutral-800">Telefon Support</span>
                        <span className="text-[10px] text-neutral-500 font-medium">+49 (0) 800 123 456</span>
                      </div>
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex flex-col items-center gap-1">
                        <MapPin className="w-5 h-5 text-amber-600" />
                        <span className="text-xs font-bold text-neutral-800">Standort</span>
                        <span className="text-[10px] text-neutral-500 font-medium">München, Deutschland</span>
                      </div>
                    </div>

                    <div className="border-t border-neutral-100 pt-4">
                      <h4 className="font-extrabold text-neutral-900 mb-4 text-sm sm:text-base">Schreiben Sie uns direkt</h4>
                      
                      {isSubmitted ? (
                        <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 p-5 rounded-xl text-center space-y-2 animate-pulse">
                          <Check className="w-8 h-8 text-emerald-600 mx-auto" />
                          <h5 className="font-bold">Nachricht erfolgreich gesendet!</h5>
                          <p className="text-xs font-medium">Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 2 Stunden bei Ihnen.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleContactSubmit} className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Ihr Name (Optional)</label>
                            <input
                              type="text"
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              className="w-full text-sm border border-neutral-200 rounded-lg p-2.5 focus:ring-1 focus:ring-amber-500"
                              placeholder="z.B. Max Mustermann"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Ihre E-Mail-Adresse</label>
                            <input
                              type="email"
                              required
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              className="w-full text-sm border border-neutral-200 rounded-lg p-2.5 focus:ring-1 focus:ring-amber-500"
                              placeholder="z.B. max@domain.de"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Ihre Nachricht</label>
                            <textarea
                              required
                              rows={3}
                              value={contactMsg}
                              onChange={(e) => setContactMsg(e.target.value)}
                              className="w-full text-sm border border-neutral-200 rounded-lg p-2.5 focus:ring-1 focus:ring-amber-500"
                              placeholder="Wie können wir Ihnen beim E-Mail-Marketing helfen?"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#f2a900] hover:bg-[#dca400] text-neutral-950 disabled:bg-neutral-300 font-extrabold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                          >
                            {isSubmitting ? (
                              <span className="flex items-center gap-2">
                                <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                                Wird gesendet...
                              </span>
                            ) : (
                              <>
                                NACHRICHT SENDEN
                                <Send className="w-4 h-4" />
                              </>
                            )}
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-neutral-100 bg-neutral-50 text-center">
                <button
                  id="modal-close-footer"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2 border border-neutral-200 rounded-lg text-xs font-bold text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  Schließen
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
