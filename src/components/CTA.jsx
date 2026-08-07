import { Phone, UtensilsCrossed } from "lucide-react";
import { restaurant } from "../data/restaurant";

export default function CTA() {
  return (
    <section className="relative bg-mexred overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-30" />
      <svg
        className="absolute -top-16 -left-16 w-64 h-64 text-cream/10"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <h2 className="font-display font-black text-cream text-3xl sm:text-4xl md:text-5xl leading-tight text-balance mb-5">
          Craving Something Bold?
        </h2>
        <p className="text-cream/85 text-base sm:text-lg max-w-xl mx-auto mb-9">
          Authentic Mexican flavors and hand-crafted margaritas are waiting
          for you in Lawrenceville. Dine-in, takeaway, or no-contact delivery
          — however you want it.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream text-mexred font-bold text-sm sm:text-base hover:bg-gold transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
          >
            <UtensilsCrossed size={18} aria-hidden="true" />
            Explore the Menu
          </a>
          <a
            href={restaurant.phoneHref}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-cream/60 text-cream font-bold text-sm sm:text-base hover:bg-cream/10 transition-all duration-200"
          >
            <Phone size={18} aria-hidden="true" />
            Call {restaurant.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
