import { Star, Image } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      id: "testi-1",
      name: "Marcus S.",
      age: 42,
      role: "Online-Marketing-Berater",
      text: "KlickTipp hat meine Newsletter-Öffnungsrate um 40 % gesteigert. Die Automatisierung ist einfach genial.",
      rating: 5,
    },
    {
      id: "testi-2",
      name: "Sabine W.",
      age: 38,
      role: "Inhaberin eines Onlineshops",
      text: "Endlich ein Tool, das wirklich DSGVO-konform ist. Der deutsche Support ist hervorragend.",
      rating: 5,
    },
    {
      id: "testi-3",
      name: "Thomas K.",
      age: 45,
      role: "Geschäftsführer",
      text: "Dank KlickTipp sparen wir wöchentlich mehrere Stunden Zeit. Unsere Kunden erhalten vollautomatisch genau die passenden Angebote.",
      rating: 5,
    },
    {
      id: "testi-4",
      name: "Julia M.",
      age: 31,
      role: "Freiberufliche Designerin",
      text: "Die Einrichtung war super verständlich. Die tag-basierte Segmentierung hat meine Conversion-Rate extrem verbessert.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-16 bg-[#fffdf0] border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="flex justify-center items-center gap-1.5 text-yellow-500 font-bold">
            <span className="text-2xl">✨</span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight leading-none inline-block">
              Was Nutzer über KlickTipp sagen
            </h2>
          </div>
          {/* Yellow/Amber accent line to match the white and yellow theme */}
          <div className="w-16 h-1 bg-[#f2a900] mx-auto rounded-full" />
          
          <p className="text-sm sm:text-base text-neutral-600 font-semibold uppercase tracking-wide">
            Erfahrungen von echten Anwendern – Bewertung: <span className="text-amber-600 font-extrabold">SEHR GUT</span>
          </p>
        </div>

        {/* 2 Testimonial Cards next to each other */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg border border-neutral-200 p-6 text-left shadow-sm flex flex-col justify-between space-y-4 hover:shadow transition-shadow"
            >
              <p className="text-sm sm:text-base text-neutral-700 font-medium italic leading-relaxed">
                „{review.text}“
              </p>
              
              <div className="space-y-1 pt-2 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-neutral-900 text-sm">
                    {review.name} ({review.age} Jahre)
                  </h4>
                  <p className="text-xs text-neutral-500 font-medium">
                    {review.role}
                  </p>
                </div>
                {/* 5 Stars */}
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* So funktioniert KlickTipp Section */}
        <div className="max-w-4xl mx-auto pt-8">
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 md:p-8 text-left shadow-md flex flex-col md:flex-row gap-8 items-center">
            
            {/* Left Column: Woman's headshot (Brunette smiling on blurred nature background) */}
            <div className="w-full md:w-1/3 shrink-0 flex justify-center">
              <img
                src="/testimonials-image.webp"
                alt="KlickTipp Anwenderin"
                className="rounded-xl w-full max-w-[240px] object-cover aspect-[3/4] shadow-md border border-neutral-100"
                width={600}
                height={800}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Column: Steps description */}
            <div className="w-full md:w-2/3 space-y-6">
              <div className="space-y-1.5 text-center md:text-left">
                <h3 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight leading-none">
                  So funktioniert KlickTipp
                </h3>
                <p className="text-sm text-neutral-500 font-bold leading-relaxed">
                  Schritt für Schritt zu Ihrer ersten vollautomatischen Kampagne
                </p>
              </div>

              {/* 4 Column/List steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Step 1 */}
                <div className="space-y-1 bg-neutral-50 p-4 rounded-xl border border-neutral-200/50">
                  <div className="flex items-center gap-2">
                    <span className="w-5.5 h-5.5 rounded-full bg-[#f2a900] text-neutral-950 flex items-center justify-center text-xs font-bold shrink-0">1</span>
                    <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-800">Anmelden</h4>
                  </div>
                  <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                    Registrieren Sie sich heute noch und wählen Sie Ihr passendes Paket.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="space-y-1 bg-neutral-50 p-4 rounded-xl border border-neutral-200/50">
                  <div className="flex items-center gap-2">
                    <span className="w-5.5 h-5.5 rounded-full bg-[#f2a900] text-neutral-950 flex items-center justify-center text-xs font-bold shrink-0">2</span>
                    <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-800">Erstellen</h4>
                  </div>
                  <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                    Erstellen Sie Ihre erste KlickTipp-Liste und legen Sie Ihre Kontakte an.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="space-y-1 bg-neutral-50 p-4 rounded-xl border border-neutral-200/50">
                  <div className="flex items-center gap-2">
                    <span className="w-5.5 h-5.5 rounded-full bg-[#f2a900] text-neutral-950 flex items-center justify-center text-xs font-bold shrink-0">3</span>
                    <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-800">Nutzen</h4>
                  </div>
                  <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                    Nutzen Sie die Live-Schulung / Videos, um Ihre ersten Kampagnen zu erstellen.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="space-y-1 bg-neutral-50 p-4 rounded-xl border border-neutral-200/50">
                  <div className="flex items-center gap-2">
                    <span className="w-5.5 h-5.5 rounded-full bg-[#f2a900] text-neutral-950 flex items-center justify-center text-xs font-bold shrink-0">4</span>
                    <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-800">Analysieren</h4>
                  </div>
                  <p className="text-xs text-neutral-600 font-medium leading-relaxed">
                    Analysieren Sie Ihre Ergebnisse und optimieren Sie Ihre Strategie.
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
