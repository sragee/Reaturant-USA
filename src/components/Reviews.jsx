import { Star, Quote, ExternalLink } from "lucide-react";
import { restaurant, reviews } from "../data/restaurant";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-terracotta font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
            What Guests Say
          </span>
          <h2 className="font-display font-bold text-charcoal text-3xl sm:text-4xl md:text-5xl mt-3 mb-6 text-balance">
            Loved by Lawrenceville
          </h2>
          <div className="inline-flex items-center gap-3 bg-white rounded-full pl-2 pr-5 py-2 shadow-sm border border-charcoal/[0.06]">
            <div className="flex items-center gap-1 text-gold" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <span className="font-display font-bold text-charcoal text-lg">
              {restaurant.rating}
            </span>
            <span className="text-charcoal/50 text-sm">
              · {restaurant.reviewCount.toLocaleString()} Google reviews
            </span>
          </div>
        </div>

        {/* Named reviews */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-10">
          {reviews.named.map((r) => (
            <figure
              key={r.name}
              className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-charcoal/[0.06] flex flex-col"
            >
              <Quote className="text-terracotta/30 mb-4" size={28} aria-hidden="true" />
              <blockquote className="text-charcoal/75 text-sm sm:text-base leading-relaxed flex-1">
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-charcoal/[0.06] flex items-center justify-between">
                <span className="font-display font-bold text-charcoal">{r.name}</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wide font-semibold text-terracotta bg-terracotta/10 px-2.5 py-1 rounded-full">
                  {r.badge}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Short excerpts */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {reviews.excerpts.map((quote, i) => (
            <blockquote
              key={i}
              className="text-charcoal/60 text-sm italic leading-relaxed bg-charcoal/[0.03] rounded-xl p-5 border border-charcoal/[0.05]"
            >
              "{quote}"
              <span className="block not-italic text-xs text-charcoal/40 mt-2 font-medium">
                — Google review
              </span>
            </blockquote>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={restaurant.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-charcoal text-charcoal font-semibold text-sm sm:text-base hover:bg-charcoal hover:text-cream transition-all duration-200"
          >
            See More Reviews on Google
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
