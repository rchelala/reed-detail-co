import {
  Sparkles,
  Layers,
  Droplets,
  ShieldCheck,
  Trash2,
  Star,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Full Garage Deep Clean",
    description:
      "Top-to-bottom garage detailing — walls, ceilings, shelving, and every corner. We leave nothing behind.",
  },
  {
    icon: Layers,
    title: "Floor Scrubbing & Degreasing",
    description:
      "Stubborn oil stains, grease buildup, and years of grime removed with professional-grade scrubbing and degreasing solutions.",
  },
  {
    icon: Droplets,
    title: "Pressure Washing",
    description:
      "High-pressure cleaning for garage floors, walls, and driveways. Blast away years of buildup in a fraction of the time.",
  },
  {
    icon: ShieldCheck,
    title: "Floor Sealing & Coating",
    description:
      "Protect your concrete floor with a professional sealant that resists future staining and extends the life of your slab.",
  },
  {
    icon: Trash2,
    title: "Debris & Cobweb Removal",
    description:
      "We clear out cobwebs, dust, and debris from every surface — rafters, corners, shelving, and beyond.",
  },
  {
    icon: Star,
    title: "Move-In / Move-Out Clean",
    description:
      "Selling, buying, or renting? We get garages spotless and move-in ready so the space makes a strong first impression.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-brand-dark">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subheading">What We Do</p>
          <h2 className="section-heading mb-4">
            Cleaning Services Built for Results
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Every service is focused on one thing: your garage. Reed Detail Co
            delivers a level of clean you have to see to believe.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="card group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center mb-5 group-hover:bg-brand-orange/20 transition-colors">
                  <Icon size={24} className="text-brand-orange" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a href="#contact" className="btn-primary">
            Request a Free Quote
            <Sparkles size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
