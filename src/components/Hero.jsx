import { ChevronDown, Phone, MapPin, UtensilsCrossed } from "lucide-react";
import { restaurant } from "../data/restaurant";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end sm:items-center overflow-hidden bg-charcoal"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/30 to-charcoal/60" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      {/* Decorative geometric pattern */}
      <svg
        className="absolute -bottom-10 -right-10 w-72 h-72 sm:w-96 sm:h-96 text-gold/10 rotate-12"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="45" stroke="currentColor" strokeWidth="1.5" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * Math.PI) / 8;
          return (
            <line
              key={i}
              x1={100 + 45 * Math.cos(angle)}
              y1={100 + 45 * Math.sin(angle)}
              x2={100 + 95 * Math.cos(angle)}
              y2={100 + 95 * Math.sin(angle)}
              stroke="currentColor"
              strokeWidth="1"
            />
          );
        })}
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 sm:pt-32 pb-16 sm:pb-24 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-charcoal/40 backdrop-blur-sm px-4 py-1.5 mb-6 sm:mb-8 animate-[fadeIn_0.8s_ease-out]">
            <span className="flex text-gold text-sm tracking-wide" aria-hidden="true">
              ★★★★★
            </span>
            <span className="text-cream/90 text-xs sm:text-sm font-semibold tracking-wide">
              4.8 · {restaurant.reviewCount.toLocaleString()}+ Google Reviews
            </span>
          </div>

          <h1 className="font-display font-black text-cream leading-[0.95] text-balance text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            Tacos &amp; Tequilas
          </h1>
          <p className="font-display italic text-gold text-2xl sm:text-3xl md:text-4xl mt-2 mb-6 sm:mb-8">
            Mexican Grill — Lawrenceville
          </p>

          <p className="text-cream/85 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mb-10 font-light">
            Bold Mexican flavors, hand-crafted margaritas, and a fiesta every
            day in Lawrenceville. Dine-in, takeaway, and no-contact delivery —
            Latino-owned and proud to welcome everyone to the table.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-terracotta text-cream font-semibold text-sm sm:text-base hover:bg-mexred transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-terracotta/20"
            >
              <UtensilsCrossed size={18} aria-hidden="true" />
              Explore Menu
            </a>
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full border border-cream/30 text-cream font-semibold text-sm sm:text-base hover:bg-cream/10 hover:border-cream/50 transition-all duration-200"
            >
              <MapPin size={18} aria-hidden="true" />
              Get Directions
            </a>
            <a
              href={restaurant.phoneHref}
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full text-gold font-semibold text-sm sm:text-base hover:text-gold/80 transition-colors duration-200"
            >
              <Phone size={18} aria-hidden="true" />
              Call to Order
            </a>
          </div>
        </div>
      </div>

      <a
        href="#intro"
        aria-label="Scroll to learn more"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-cream/60 hover:text-cream transition-colors animate-bounce"
        style={{ animationDuration: "2.2s" }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
