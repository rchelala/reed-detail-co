"use client";

import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(000) 000-0000",
    href: "tel:+10000000000",
    note: "Placeholder — update with real number",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@reeddetailco.com",
    href: "mailto:hello@reeddetailco.com",
    note: "Placeholder — update with real email",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Greater Local Area",
    href: null,
    note: "Update with actual service region",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat, 7am–6pm",
    href: null,
    note: null,
  },
];

export default function Contact() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: Wire up form submission (e.g., Formspree, Resend, or Next.js API route)
    alert("Thanks! Form submission will be wired up with a real endpoint soon.");
  }

  return (
    <section id="contact" className="section-padding bg-brand-dark">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subheading">Get in Touch</p>
          <h2 className="section-heading mb-4">
            Ready for a Spotless Space?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Fill out the form and we&apos;ll get back to you with a free,
            no-obligation quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-6">
              Contact Information
            </h3>
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex gap-4 items-start p-5 rounded-xl bg-brand-dark-2 border border-brand-dark-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                      {item.label}
                    </p>
                    <p className="text-white font-semibold">{item.value}</p>
                    {item.note && (
                      <p className="text-slate-600 text-xs mt-1 italic">
                        {item.note}
                      </p>
                    )}
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block hover:opacity-80 transition-opacity">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </div>

          {/* Quote Form */}
          <div className="bg-brand-dark-2 rounded-2xl p-8 border border-brand-dark-3">
            <h3 className="text-xl font-bold text-white mb-6">
              Request a Free Quote
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John"
                    className="w-full bg-brand-dark border border-brand-dark-3 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-orange transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Smith"
                    className="w-full bg-brand-dark border border-brand-dark-3 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-orange transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(555) 123-4567"
                  className="w-full bg-brand-dark border border-brand-dark-3 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-orange transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-brand-dark border border-brand-dark-3 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-orange transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">
                  Service Type
                </label>
                <select
                  required
                  className="w-full bg-brand-dark border border-brand-dark-3 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors text-sm"
                >
                  <option value="">Select a service...</option>
                  <option>Full Garage Deep Clean</option>
                  <option>Floor Scrubbing & Degreasing</option>
                  <option>Pressure Washing</option>
                  <option>Floor Sealing & Coating</option>
                  <option>Debris & Cobweb Removal</option>
                  <option>Move-In / Move-Out Clean</option>
                  <option>Multiple Services / Bundle</option>
                  <option>Not Sure — Send Me a Quote</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">
                  Tell Us About Your Space
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your garage — approximate size, main issues (oil stains, clutter, etc.), and anything else we should know..."
                  className="w-full bg-brand-dark border border-brand-dark-3 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-orange transition-colors text-sm resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                <Send size={16} />
                Send My Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
