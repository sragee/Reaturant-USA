import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { restaurant } from "../data/restaurant";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70 pt-16 sm:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-cream/10">
          <div>
            <p className="font-display font-bold text-cream text-xl mb-1">
              TACOS &amp; TEQUILAS
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-cream/40 mb-5">
              Mexican Grill · Lawrenceville
            </p>
            <p className="text-sm leading-relaxed text-cream/55">
              Authentic Mexican cuisine, hand-crafted margaritas, and a fiesta
              every day. Latino-owned &amp; LGBTQ+ friendly.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-cream mb-4 text-sm uppercase tracking-wider">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-cream mb-4 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-terracotta flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{restaurant.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-terracotta flex-shrink-0" aria-hidden="true" />
                <a href={restaurant.phoneHref} className="hover:text-gold transition-colors">
                  {restaurant.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-terracotta flex-shrink-0" aria-hidden="true" />
                <a href={restaurant.emailHref} className="hover:text-gold transition-colors break-all">
                  {restaurant.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-cream mb-4 text-sm uppercase tracking-wider">
              Hours
            </h3>
            <ul className="space-y-2 text-sm">
              {restaurant.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <Clock size={14} className="text-terracotta flex-shrink-0" aria-hidden="true" />
                    {h.days}
                  </span>
                  <span className="text-cream/45">{h.time}</span>
                </li>
              ))}
            </ul>
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-terracotta hover:text-gold transition-colors text-sm font-semibold"
            >
              View on Google Maps
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/40">
          <p>&copy; 2026 Tacos &amp; Tequilas Mexican Grill. All rights reserved.</p>
          <p>Demo site built to showcase what's possible — not the restaurant's official website.</p>
        </div>
      </div>
    </footer>
  );
}
