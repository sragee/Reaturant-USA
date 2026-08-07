import { Heart, Users, UtensilsCrossed, Truck } from "lucide-react";

const points = [
  {
    icon: Heart,
    title: "Latino-Owned",
    desc: "A proudly Latino-owned kitchen bringing authentic Mexican cooking to Lawrenceville.",
  },
  {
    icon: Users,
    title: "Welcoming to All",
    desc: "LGBTQ+ friendly and open-armed — every guest is treated like family at the table.",
  },
  {
    icon: UtensilsCrossed,
    title: "Full, Varied Menu",
    desc: "Tacos, fajitas, grilled specialties, bowls, salads, and a full bar — plenty to explore.",
  },
  {
    icon: Truck,
    title: "Dine In or Delivered",
    desc: "Dine-in, takeaway, and no-contact delivery, so your fiesta comes however you need it.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2">
            <span className="text-terracotta font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
              Our Story
            </span>
            <h2 className="font-display font-bold text-charcoal text-3xl sm:text-4xl md:text-5xl mt-3 mb-6 text-balance">
              Good food, good company, every single day
            </h2>
            <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed mb-5">
              Tacos &amp; Tequilas Mexican Grill in Lawrenceville is a
              Latino-owned restaurant built around authentic Mexican cuisine,
              hand-crafted margaritas, and a lively, welcoming atmosphere.
            </p>
            <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed">
              With a rating of 4.8 stars across more than 9,000 Google
              reviews, it's become a go-to spot for locals — known for a menu
              with real variety, generous portions, and attentive service.
            </p>
          </div>

          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5 sm:gap-6">
            {points.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-charcoal/[0.06] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-terracotta/10 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-terracotta" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-charcoal text-lg mb-2">
                  {title}
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
