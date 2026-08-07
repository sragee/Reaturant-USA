import { signatureDishes } from "../data/restaurant";

export default function SignatureDishes() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <span className="text-terracotta font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
              Guest Favorites
            </span>
            <h2 className="font-display font-bold text-charcoal text-3xl sm:text-4xl md:text-5xl mt-3 text-balance">
              Signature Dishes
            </h2>
          </div>
          <p className="text-charcoal/60 max-w-sm text-sm sm:text-base">
            The dishes locals order again and again — including our most
            popular plate, the Tampiqueña Steak.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {signatureDishes.map((dish, i) => (
            <article
              key={dish.name}
              className={`group relative self-start rounded-2xl overflow-hidden shadow-lg ${
                i === 0 ? "sm:col-span-2 lg:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
              }`}
            >
              <img
                src={dish.image}
                alt={dish.name}
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-gold text-charcoal text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3">
                  {dish.tag}
                </span>
                <h3 className="font-display font-bold text-cream text-xl sm:text-2xl mb-1.5">
                  {dish.name}
                </h3>
                <p className="text-cream/75 text-sm leading-relaxed max-w-md">
                  {dish.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
