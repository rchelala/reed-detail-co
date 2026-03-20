import {
  Sparkles,
  Building2,
  Wrench,
  Droplets,
  ShieldCheck,
  Star,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Garage Deep Clean",
    description:
      "Full top-to-bottom garage detailing including floor scrubbing, wall washing, cobweb removal, and debris disposal. Leave nothing behind.",
  },
  {
    icon: Building2,
    title: "Commercial Space Cleaning",
    description:
      "Professional-grade cleaning for commercial properties, warehouses, and retail spaces. Flexible scheduling to minimize disruption.",
  },
  {
    icon: Wrench,
    title: "Workshop & Bay Detailing",
    description:
      "Specialized cleaning for mechanic bays, fleet garages, and industrial workshops. Oil stains, grease, and grime are no match.",
  },
  {
    icon: Droplets,
    title: "Pressure Washing",
    description:
      "High-pressure cleaning for driveways, concrete floors, exterior walls, and more. Blast away years of buildup in hours.",
  },
  {
    icon: ShieldCheck,
    title: "Floor Treatment & Sealing",
    description:
      "Protect your concrete with professional-grade sealants and coatings that resist staining and extend the life of your floor.",
  },
  {
    icon: Star,
    title: "Move-In / Move-Out Clean",
    description:
      "Preparing a property for sale or a new tenant? We get garages and utility spaces spotless and ready for first impressions.",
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
            From residential garages to commercial facilities, Reed Detail Co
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
