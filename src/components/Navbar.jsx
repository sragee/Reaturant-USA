import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderHeight(el.getBoundingClientRect().height);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed top-0 inset-x-0 z-50">
      {/* Announcement bar */}
      <div className="bg-charcoal text-cream text-[11px] sm:text-xs tracking-[0.18em] uppercase text-center py-2 px-4 font-medium">
        Authentic Mexican Cuisine • Tacos • Tequila • Good Times
      </div>

      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-[0_4px_24px_rgba(26,24,21,0.08)]"
            : "bg-cream/70 backdrop-blur-sm"
        }`}
        aria-label="Primary"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a
              href="#home"
              className="font-display font-bold tracking-tight text-charcoal leading-none py-2 -my-2"
              aria-label="Tacos and Tequilas Mexican Grill, home"
            >
              <span className="block text-lg sm:text-xl md:text-2xl">
                TACOS <span className="text-terracotta">&amp;</span> TEQUILAS
              </span>
              <span className="block text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-charcoal/60 font-body font-semibold mt-0.5">
                Mexican Grill · Lawrenceville
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center gap-8 font-body text-sm font-semibold tracking-wide text-charcoal/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative py-2 hover:text-terracotta transition-colors duration-200 after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-terracotta after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="#menu"
                className="px-5 py-2.5 rounded-full border border-charcoal/20 text-charcoal text-sm font-semibold hover:border-terracotta hover:text-terracotta transition-colors duration-200"
              >
                View Menu
              </a>
              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-terracotta text-cream text-sm font-semibold hover:bg-mexred transition-colors duration-200 shadow-sm"
              >
                Get Directions
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-charcoal"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          style={
            headerHeight
              ? { top: headerHeight, height: `calc(100vh - ${headerHeight}px)` }
              : undefined
          }
          className={`lg:hidden fixed inset-x-0 top-[104px] h-[calc(100vh-104px)] bg-cream transition-transform duration-300 ease-out overflow-y-auto ${
            open ? "translate-x-0" : "translate-x-full pointer-events-none"
          }`}
        >
          <ul className="flex flex-col px-6 py-8 gap-1 font-display text-2xl text-charcoal">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-charcoal/10">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 hover:text-terracotta transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 px-6 pb-10">
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-terracotta text-cream font-semibold"
            >
              <MapPin size={18} aria-hidden="true" /> Get Directions
            </a>
            <a
              href={restaurant.phoneHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-charcoal/20 text-charcoal font-semibold"
            >
              <Phone size={18} aria-hidden="true" /> Call {restaurant.phone}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
