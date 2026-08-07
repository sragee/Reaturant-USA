import { Star, Heart, Utensils } from "lucide-react";
import { restaurant } from "../data/restaurant";

export default function Intro() {
  return (
    <section id="intro" className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1583224964978-2257b960c3d3?auto=format&fit=crop&w=1000&q=80"
                alt="Colorful spread of authentic Mexican dishes and salsas"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-charcoal text-cream rounded-2xl px-6 py-5 shadow-xl max-w-[220px]">
              <div className="flex items-center gap-1 text-gold mb-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="font-display text-2xl font-bold leading-none">4.8</p>
              <p className="text-xs text-cream/70 mt-1">
                from {restaurant.reviewCount.toLocaleString()} Google reviews
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 text-terracotta font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase mb-4">
              <Utensils size={16} aria-hidden="true" /> Welcome to the Table
            </span>
            <h2 className="font-display font-bold text-charcoal text-3xl sm:text-4xl md:text-5xl leading-tight text-balance mb-6">
              A Latino-owned kitchen serving Lawrenceville with heart
            </h2>
            <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed mb-5">
              At Tacos &amp; Tequilas Mexican Grill, every plate is built on
              bold, authentic Mexican flavor — from street-style tacos to
              sizzling fajitas and hand-crafted margaritas. It's a Latino-owned
              restaurant proud to be LGBTQ+ friendly and welcoming to every
              guest who walks through the door.
            </p>
            <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed mb-8">
              Whether you're settling in for dine-in, grabbing takeaway, or
              ordering no-contact delivery, expect a lively atmosphere and a
              menu with real variety — the kind of place regulars come back to
              again and again.
            </p>

            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <Heart size={20} className="text-terracotta" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-charcoal">Latino-Owned</p>
                  <p className="text-sm text-charcoal/60">& LGBTQ+ friendly</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <Star size={20} className="text-terracotta" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-charcoal">4.8 Stars</p>
                  <p className="text-sm text-charcoal/60">9,010+ Google reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
