import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { menu } from "../data/restaurant";

// Show a curated set of categories on the homepage; keep it substantial but scannable.
const FEATURED_CATEGORIES = [
  "Tacos",
  "Botanas / Appetizers",
  "Grilled Specialties",
  "Fajitas",
  "Bowls",
  "Mexican Specialties",
];

export default function FeaturedMenu() {
  const featured = menu.filter((cat) => FEATURED_CATEGORIES.includes(cat.category));
  const [active, setActive] = useState(featured[0].category);
  const activeCategory = featured.find((c) => c.category === active);

  return (
    <section id="menu" className="bg-charcoal py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-gold font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
            The Menu
          </span>
          <h2 className="font-display font-bold text-cream text-3xl sm:text-4xl md:text-5xl mt-3 mb-5 text-balance">
            Real Mexican Cooking, Full Portions
          </h2>
          <p className="text-cream/60 text-base sm:text-lg">
            From street tacos to sizzling fajitas — a full menu of authentic
            dishes made to share.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-14" role="tablist" aria-label="Menu categories">
          {featured.map((cat) => (
            <button
              key={cat.category}
              role="tab"
              aria-selected={active === cat.category}
              onClick={() => setActive(cat.category)}
              className={`px-4 sm:px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 min-h-[44px] ${
                active === cat.category
                  ? "bg-terracotta text-cream shadow-md shadow-terracotta/20"
                  : "bg-cream/5 text-cream/70 hover:bg-cream/10 border border-cream/10"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {activeCategory?.note && (
          <p className="text-center text-gold/80 text-sm italic -mt-6 mb-8">
            {activeCategory.note}
          </p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
          {activeCategory?.items.map((item) => (
            <div key={item.name} className="border-b border-cream/10 pb-5">
              <h3 className="font-display font-bold text-cream text-lg sm:text-xl mb-1.5">
                {item.name}
              </h3>
              {item.desc && (
                <p className="text-cream/55 text-sm leading-relaxed">{item.desc}</p>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-cream/40 text-xs sm:text-sm mt-10 italic">
          Ask your server for current pricing.
        </p>

        <div className="flex justify-center mt-8">
          <a
            href="https://ttatl.com/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-charcoal font-bold text-sm sm:text-base hover:bg-gold/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-gold/10"
          >
            View Full Menu
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
