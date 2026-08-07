import { Martini, Wine, Beer, GlassWater } from "lucide-react";
import { drinks } from "../data/restaurant";

const groups = [
  {
    title: "Margaritas",
    icon: Martini,
    list: drinks.margaritas,
  },
  {
    title: "Signature Cocktails",
    icon: GlassWater,
    list: drinks.cocktails,
  },
  {
    title: "Tequila Selection",
    icon: Wine,
    list: drinks.tequilas,
  },
  {
    title: "Beer & Wine",
    icon: Beer,
    list: [...drinks.beer.draft.slice(0, 4), ...drinks.wine.red, "Prosecco"],
  },
];

export default function Drinks() {
  return (
    <section className="relative bg-deepgreen py-20 sm:py-28 overflow-hidden">
      {/* Decorative pattern */}
      <svg
        className="absolute top-0 left-0 w-full h-24 sm:h-32 text-gold/10"
        preserveAspectRatio="none"
        viewBox="0 0 400 40"
        aria-hidden="true"
      >
        <path
          d="M0 20 Q 25 0 50 20 T 100 20 T 150 20 T 200 20 T 250 20 T 300 20 T 350 20 T 400 20"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-gold font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
            Bar &amp; Spirits
          </span>
          <h2 className="font-display font-bold text-cream text-3xl sm:text-4xl md:text-5xl mt-3 mb-5 text-balance">
            Raise a Glass
          </h2>
          <p className="text-cream/65 text-base sm:text-lg">
            Hand-crafted margaritas, a serious tequila selection, and
            signature cocktails to match every plate.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {groups.map(({ title, icon: Icon, list }) => (
            <div
              key={title}
              className="bg-cream/[0.06] border border-cream/10 rounded-2xl p-6 sm:p-7 backdrop-blur-sm hover:bg-cream/[0.09] transition-colors duration-300"
            >
              <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center mb-5">
                <Icon size={20} className="text-gold" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-cream text-lg sm:text-xl mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {list.map((item) => (
                  <li key={item} className="text-cream/60 text-sm leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-cream/40 text-xs sm:text-sm mt-12 italic">
          Aguas frescas also available: strawberry, mango, guava, peach,
          tamarindo, piña colada, jamaica, horchata &amp; passion fruit.
        </p>
      </div>
    </section>
  );
}
