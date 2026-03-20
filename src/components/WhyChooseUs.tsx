import { Clock, DollarSign, ThumbsUp, ShieldCheck, Users, Zap } from "lucide-react";

const reasons = [
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    description:
      "We stand behind every job. If something isn't right, we come back and make it right — no questions asked.",
  },
  {
    icon: Clock,
    title: "Reliable & On Time",
    description:
      "We show up when we say we will, work efficiently, and leave on schedule. Your time is valuable.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprises. You get a clear quote upfront and pay exactly what was agreed.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Insured",
    description:
      "Reed Detail Co is fully insured. You can have complete peace of mind while we work on your property.",
  },
  {
    icon: Zap,
    title: "Professional-Grade Equipment",
    description:
      "We use commercial-quality cleaning equipment and solutions that deliver a deeper clean than standard methods.",
  },
  {
    icon: Users,
    title: "Locally Owned & Operated",
    description:
      "We're not a franchise — we're your neighbors. We take pride in serving our community and building lasting relationships.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-brand-dark">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <p className="section-subheading">Why Reed Detail Co</p>
            <h2 className="section-heading mb-6">
              We Don&apos;t Cut Corners. <br />
              <span className="text-brand-orange">We Clean Them.</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Plenty of companies will sweep a floor and call it a day. Reed
              Detail Co treats every job like it&apos;s our reputation on the
              line — because it is. We go further, stay longer, and deliver
              results that speak for themselves.
            </p>
            <a href="#contact" className="btn-primary">
              Get Started Today
            </a>
          </div>

          {/* Right — feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="flex gap-4 p-5 rounded-xl bg-brand-dark-2 border border-brand-dark-3 hover:border-brand-orange/30 transition-colors"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center">
                    <Icon size={20} className="text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
