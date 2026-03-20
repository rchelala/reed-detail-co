import { ArrowRight, CheckCircle } from "lucide-react";

const highlights = [
  "Residential Garages",
  "Commercial Spaces",
  "Fleet Bays & Workshops",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background — replace src with real hero image when available */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder gradient background — swap for <Image> with a real photo */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        {/* Decorative orange glow */}
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-orange/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-orange/5 blur-[100px] pointer-events-none" />
        {/* Dark overlay for text legibility when a real photo is used */}
        <div className="absolute inset-0 bg-brand-dark/60" />
      </div>

      <div className="relative z-10 container-max section-padding w-full pt-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            Professional Garage &amp; Commercial Cleaning
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white mb-6">
            Need a Reed?{" "}
            <span className="text-brand-orange block sm:inline">
              Call Reed Detail Co.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
            We transform grimy garages and commercial spaces into spotless,
            showroom-quality environments. Thorough, reliable, and built on
            results.
          </p>

          {/* Highlights */}
          <ul className="flex flex-wrap gap-x-6 gap-y-3 mb-10">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <CheckCircle size={16} className="text-brand-orange shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary text-base">
              Get a Free Quote
              <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn-secondary text-base">
              Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs text-slate-400 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-400 to-transparent" />
      </div>
    </section>
  );
}
