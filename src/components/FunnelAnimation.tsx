import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, Filter, DollarSign, Sparkles, Plus, Play, Pause } from "lucide-react";

interface LeadParticle {
  id: number;
  emoji: string;
  type: "lead" | "money";
  x: number; // percentage horizontal offset
  delay: number;
}

export default function FunnelAnimation() {
  const [particles, setParticles] = useState<LeadParticle[]>([]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stats, setStats] = useState({
    leadsEntered: 120,
    conversions: 36,
  });

  const leadEmojis = ["👤", "🏃", "🙋", "👩‍💻", "👨‍💼", "🚀"];
  const moneyEmojis = ["💰", "💵", "💸", "🪙"];

  // Add a lead manually
  const triggerLead = () => {
    const id = Date.now() + Math.random();
    const randomLeadEmoji = leadEmojis[Math.floor(Math.random() * leadEmojis.length)];
    
    // Add lead particle
    const newLead: LeadParticle = {
      id,
      emoji: randomLeadEmoji,
      type: "lead",
      x: 30 + Math.random() * 40, // keep centered above funnel
      delay: 0,
    };

    setParticles((prev) => [...prev, newLead]);
    setStats((prev) => ({ ...prev, leadsEntered: prev.leadsEntered + 1 }));

    // After 1.2 seconds (approx time to reach the bottom of the funnel), convert to money
    setTimeout(() => {
      // Remove lead particle and spawn money particle
      setParticles((prev) => prev.filter((p) => p.id !== id));
      
      const moneyId = id + 1000;
      const randomMoneyEmoji = moneyEmojis[Math.floor(Math.random() * moneyEmojis.length)];
      const moneyParticle: LeadParticle = {
        id: moneyId,
        emoji: randomMoneyEmoji,
        type: "money",
        x: 45 + Math.random() * 10, // tightly centered exit
        delay: 0,
      };

      setParticles((prev) => [...prev, moneyParticle]);
      setStats((prev) => ({ ...prev, conversions: prev.conversions + 1 }));

      // Clean up money particle after it falls
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== moneyId));
      }, 1000);

    }, 1200);
  };

  // Automatic simulation loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      triggerLead();
    }, 1400); // stable, lightweight pacing

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Calculate Conversion Rate
  const conversionRate = stats.leadsEntered > 0 
    ? ((stats.conversions / stats.leadsEntered) * 100).toFixed(1) 
    : "30.0";

  return (
    <section id="funnel-simulator" className="py-16 bg-neutral-50/50 border-t border-b border-neutral-200/60 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 rounded-full text-xs font-bold text-[#dca400] tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Automatisierter E-Mail-Funnel
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            Wie KlickTipp Deine Kontakte in Kunden verwandelt
          </h2>
          <p className="text-neutral-500 text-sm leading-relaxed font-medium">
            Beobachte live im Simulator, wie Interessenten durch automatisierte Tags und personalisierte Kampagnen intelligent gefiltert und vollautomatisch zu qualifizierten Kunden entwickelt werden.
          </p>
        </div>

        {/* Visualizer Frame */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200 shadow-sm">
          
          {/* Left Column: Interactive Animation Stage */}
          <div className="md:col-span-7 bg-gradient-to-br from-[#f2a900] to-[#d99600] rounded-2xl p-6 relative min-h-[420px] overflow-hidden flex flex-col justify-between shadow-xl border border-amber-400/40">
            
            {/* Background Grid Accent */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />

            {/* Stage Label */}
            <div className="flex items-center justify-between z-10 relative">
              <span className="text-[10px] uppercase font-bold tracking-wider text-white bg-white/25 px-2.5 py-1 rounded-md border border-white/20 backdrop-blur-xs">
                Live Simulator
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
                  title={isPlaying ? "Pause simulation" : "Start simulation"}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={triggerLead}
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white hover:bg-neutral-50 text-amber-700 text-xs font-black transition-all cursor-pointer shadow-md shadow-amber-900/10"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3px]" />
                  Lead (+)
                </button>
              </div>
            </div>

            {/* Animation Canvas */}
            <div className="flex-1 relative w-full h-full min-h-[280px]">
              
              {/* Particles Render */}
              <AnimatePresence>
                {particles.map((particle) => {
                  if (particle.type === "lead") {
                    return (
                      <motion.div
                        key={particle.id}
                        initial={{ y: -20, x: `${particle.x}%`, opacity: 0, scale: 0.5 }}
                        animate={{ 
                          y: [0, 80, 150], 
                          x: [`${particle.x}%`, `${particle.x * 0.9 + 5}%`, "50%"],
                          opacity: [0, 1, 1],
                          scale: [0.8, 1.1, 0.7]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        className="absolute text-2xl z-20 pointer-events-none filter drop-shadow-[0_3px_5px_rgba(0,0,0,0.2)]"
                      >
                        {particle.emoji}
                      </motion.div>
                    );
                  } else {
                    // Money exiting from bottom of funnel
                    return (
                      <motion.div
                        key={particle.id}
                        initial={{ y: 220, x: "50%", opacity: 0, scale: 0.6 }}
                        animate={{ 
                          y: [220, 260, 290], 
                          x: ["50%", `${particle.x}%`],
                          opacity: [0, 1, 0],
                          scale: [0.6, 1.4, 0.9]
                        }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="absolute text-3xl z-20 pointer-events-none filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
                      >
                        {particle.emoji}
                      </motion.div>
                    );
                  }
                })}
              </AnimatePresence>

              {/* 1. Traffic Top Zone */}
              <div className="absolute top-2 left-0 right-0 text-center pointer-events-none">
                <span className="text-[10px] font-black text-amber-950 uppercase tracking-widest">
                  Ungesicherter Traffic (Interessenten)
                </span>
              </div>

              {/* 2. FUNNEL GRAPHIC - Elegant wireframe outline in center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-4">
                
                {/* Funnel SVG representation with white lines */}
                <svg className="w-48 sm:w-56 h-auto text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Outer Ring Top */}
                  <ellipse cx="100" cy="40" rx="75" ry="15" className="stroke-white" strokeWidth="2.5" strokeDasharray="3 3" />
                  
                  {/* Funnel Cone Left */}
                  <path d="M25 40 L85 160" className="stroke-white" strokeWidth="3" />
                  {/* Funnel Cone Right */}
                  <path d="M175 40 L115 160" className="stroke-white" strokeWidth="3" />
                  
                  {/* Mid Ring */}
                  <ellipse cx="100" cy="100" rx="45" ry="9" className="stroke-white/80" strokeWidth="2" />
                  
                  {/* Filter Stage Text or Accent */}
                  <ellipse cx="100" cy="160" rx="15" ry="5" className="stroke-white" strokeWidth="3.5" />
                  
                  {/* Spout Bottom */}
                  <path d="M85 160 L85 200" className="stroke-white" strokeWidth="3.5" />
                  <path d="M115 160 L115 200" className="stroke-white" strokeWidth="3.5" />

                  {/* Internal grid lines to look like scanning filters */}
                  <line x1="60" y1="90" x2="140" y2="90" className="stroke-white/30" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="75" y1="130" x2="125" y2="130" className="stroke-white/40" strokeWidth="1" strokeDasharray="2 2" />
                </svg>

                {/* Micro labels beside funnel */}
                <div className="absolute top-[35%] left-[8%] sm:left-[15%] flex items-center gap-1.5 bg-white text-neutral-900 shadow-md rounded-full px-2.5 py-1 text-[10px] font-black border border-amber-200/50">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  Tagging
                </div>
                
                <div className="absolute top-[60%] right-[5%] sm:right-[12%] flex items-center gap-1.5 bg-white text-neutral-900 shadow-md rounded-full px-2.5 py-1 text-[10px] font-black border border-amber-200/50">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Automation
                </div>

              </div>

              {/* 3. Conversion Bottom Zone */}
              <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none">
                <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center justify-center gap-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                  <DollarSign className="w-3.5 h-3.5" />
                  Kunden-Gewinnung (Konvertiert)
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: Statistics & Content Explanation */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                Vom Besucher zum loyalen Kunden
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                KlickTipp leitet Interessenten nicht einfach durch einen starren Prozess. Durch das patentierte <strong className="text-neutral-950 font-bold">Tag-basierte System</strong> reagiert KlickTipp dynamisch auf das Verhalten jedes Einzelnen.
              </p>
            </div>

            {/* Mini Dashboard Counters */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200/80 text-left">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                  Generierte Leads
                </span>
                <span className="text-2xl font-black text-neutral-800 tracking-tight">
                  {stats.leadsEntered}
                </span>
                <span className="text-[10px] text-neutral-500 block font-medium mt-0.5">
                  Simuliert (Echtzeit)
                </span>
              </div>

              <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-100 text-left">
                <span className="text-[10px] uppercase font-bold text-[#b47c00] block tracking-wider">
                  Gewonnene Kunden
                </span>
                <span className="text-2xl font-black text-amber-700 tracking-tight flex items-center gap-0.5">
                  💰 {stats.conversions}
                </span>
                <span className="text-[10px] text-amber-600/80 block font-bold mt-0.5">
                  Rate: {conversionRate}%
                </span>
              </div>
            </div>

            <div className="text-[10px] text-neutral-400 font-medium leading-tight">
              *Die obigen Werte sind eine Echtzeit-Simulation zur Veranschaulichung des Funktionsprinzips und stellen keine Umsatz- oder Erfolgsgarantie dar.
            </div>

            {/* Visual Process Bullet Points */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-neutral-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Einstieg (Opt-In)</h4>
                  <p className="text-neutral-500 text-xs font-medium leading-relaxed">
                    Besucher tragen sich ein (👤) und erhalten sofort das korrekte Tag.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-neutral-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Intelligentes Tagging</h4>
                  <p className="text-neutral-500 text-xs font-medium leading-relaxed">
                    KlickTipp sortiert Klicks und Interessen aus, um relevante Mails zu senden.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#f2a900] text-neutral-950 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Kauf & Skalierung</h4>
                  <p className="text-neutral-500 text-xs font-medium leading-relaxed font-semibold">
                    Der automatisierte Kampagnen-Spout begleitet Leads intelligent bis zum erfolgreichen Abschluss (💰).
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
