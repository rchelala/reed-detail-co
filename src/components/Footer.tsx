import { Phone, Mail, Instagram, Facebook } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark-2 border-t border-brand-dark-3">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-extrabold text-white">
                Reed Detail <span className="text-brand-orange">Co.</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Need a Reed? Call Reed Detail Co. Professional garage detail
              cleaning that delivers results you have to see to believe.
            </p>
            {/* Social placeholders */}
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-brand-dark-3 flex items-center justify-center text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-brand-dark-3 flex items-center justify-center text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 transition-colors"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+10000000000"
                  className="flex items-center gap-3 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <Phone size={15} className="text-brand-orange shrink-0" />
                  (000) 000-0000{" "}
                  <span className="text-slate-600 text-xs italic">
                    (placeholder)
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@reeddetailco.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <Mail size={15} className="text-brand-orange shrink-0" />
                  hello@reeddetailco.com{" "}
                  <span className="text-slate-600 text-xs italic">
                    (placeholder)
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <a href="#contact" className="btn-primary !px-5 !py-3 text-sm">
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-dark-3 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            &copy; {year} Reed Detail Co. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Need a Reed? Call Reed Detail Co.
          </p>
        </div>
      </div>
    </footer>
  );
}
