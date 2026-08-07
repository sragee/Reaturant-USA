import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { restaurant } from "../data/restaurant";

export default function Location() {
  return (
    <section id="location" className="bg-charcoal py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-gold font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
            Find Us
          </span>
          <h2 className="font-display font-bold text-cream text-3xl sm:text-4xl md:text-5xl mt-3 text-balance">
            Visit Lawrenceville
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 items-stretch">
          <div className="rounded-2xl overflow-hidden shadow-2xl min-h-[320px] lg:min-h-full border border-cream/10">
            <iframe
              title="Map showing Tacos & Tequilas Mexican Grill, Lawrenceville"
              src={restaurant.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

          <div className="bg-cream/[0.05] border border-cream/10 rounded-2xl p-7 sm:p-10 flex flex-col justify-between">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-terracotta" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-cream text-lg mb-1">Address</h3>
                  <p className="text-cream/65 text-sm sm:text-base">{restaurant.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-terracotta" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-cream text-lg mb-1">Phone</h3>
                  <a
                    href={restaurant.phoneHref}
                    className="text-cream/65 text-sm sm:text-base hover:text-gold transition-colors"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-terracotta" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-cream text-lg mb-2">Hours</h3>
                  <ul className="space-y-1">
                    {restaurant.hours.map((h) => (
                      <li
                        key={h.days}
                        className="flex justify-between gap-4 text-cream/65 text-sm sm:text-base"
                      >
                        <span>{h.days}</span>
                        <span className="text-cream/45">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-9">
              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-terracotta text-cream font-semibold text-sm sm:text-base hover:bg-mexred transition-colors duration-200"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={restaurant.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-cream/25 text-cream font-semibold text-sm sm:text-base hover:bg-cream/10 transition-colors duration-200"
              >
                <Phone size={17} aria-hidden="true" />
                Call Restaurant
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
