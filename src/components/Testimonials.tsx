import { Star, Quote } from "lucide-react";

// Placeholder testimonials — replace with real reviews when available
const testimonials = [
  {
    name: "John D.",
    location: "Homeowner",
    rating: 5,
    text: "Reed Detail Co transformed my garage from an embarrassing mess to something I'm actually proud to show off. Professional, thorough, and fairly priced. Will absolutely hire again.",
  },
  {
    name: "Maria S.",
    location: "Small Business Owner",
    rating: 5,
    text: "We use Reed Detail Co for our shop bays on a monthly basis. They show up on time, get the work done right, and our customers always notice how clean the place looks.",
  },
  {
    name: "Tyler R.",
    location: "Property Manager",
    rating: 5,
    text: "Had three garages to turn around before new tenants moved in. Reed Detail Co handled all three in a single day. The floors alone looked brand new. Highly recommend.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-brand-orange fill-brand-orange" : "text-slate-600"}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-brand-dark-2">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subheading">Customer Reviews</p>
          <h2 className="section-heading mb-4">
            Don&apos;t Take Our Word for It
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Placeholder reviews shown below — real testimonials from satisfied
            customers will replace these soon.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="card relative">
              <Quote
                size={36}
                className="text-brand-orange/20 absolute top-6 right-6"
              />
              <StarRating rating={t.rating} />
              <p className="text-slate-300 text-sm leading-relaxed mt-4 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-slate-600 text-xs mt-10">
          * Sample testimonials shown for demonstration. Real reviews coming soon.
        </p>
      </div>
    </section>
  );
}
