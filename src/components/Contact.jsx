import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { restaurant } from "../data/restaurant";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  guests: "2",
  date: "",
  time: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Please enter a phone number.";
    if (!form.date) next.date = "Please choose a date.";
    if (!form.time) next.time = "Please choose a time.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="bg-cream py-20 sm:py-28">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-deepgreen/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={32} className="text-deepgreen" aria-hidden="true" />
          </div>
          <h2 className="font-display font-bold text-charcoal text-3xl sm:text-4xl mb-4">
            Request Received — Demo Mode
          </h2>
          <p className="text-charcoal/65 text-base sm:text-lg leading-relaxed mb-8">
            Thanks, {form.name.split(" ")[0] || "there"}! This demo form
            isn't connected to a live reservation system yet — on the live
            site, this would notify the restaurant directly. To actually
            reserve a table today, please call{" "}
            <a href={restaurant.phoneHref} className="text-terracotta font-semibold">
              {restaurant.phone}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setSubmitted(false);
            }}
            className="px-6 py-3 rounded-full border border-charcoal/20 text-charcoal font-semibold text-sm hover:border-terracotta hover:text-terracotta transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <span className="text-terracotta font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
              Get in Touch
            </span>
            <h2 className="font-display font-bold text-charcoal text-3xl sm:text-4xl md:text-5xl mt-3 mb-6 text-balance">
              Request a Reservation
            </h2>
            <p className="text-charcoal/65 text-base leading-relaxed mb-8">
              Fill out the form and our team will follow up to confirm your
              table. Prefer to talk? Call us directly.
            </p>

            <ul className="space-y-5">
              <li className="flex items-center gap-3 text-charcoal/75">
                <Phone size={18} className="text-terracotta flex-shrink-0" aria-hidden="true" />
                <a href={restaurant.phoneHref} className="hover:text-terracotta transition-colors">
                  {restaurant.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-charcoal/75">
                <Mail size={18} className="text-terracotta flex-shrink-0" aria-hidden="true" />
                <a href={restaurant.emailHref} className="hover:text-terracotta transition-colors break-all">
                  {restaurant.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-charcoal/75">
                <MapPin size={18} className="text-terracotta flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{restaurant.address.full}</span>
              </li>
              <li className="flex items-start gap-3 text-charcoal/75">
                <Clock size={18} className="text-terracotta flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm leading-relaxed">
                  Sun–Wed 11am–10pm · Thu 11am–10:30pm · Fri–Sat 11am–12am
                </span>
              </li>
            </ul>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-charcoal/[0.06] p-6 sm:p-9"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal placeholder:text-charcoal/30 focus:border-terracotta outline-none transition-colors"
                  placeholder="Jane Rodriguez"
                />
                {errors.name && (
                  <p id="name-error" className="text-mexred text-xs mt-1.5">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal placeholder:text-charcoal/30 focus:border-terracotta outline-none transition-colors"
                  placeholder="jane@example.com"
                />
                {errors.email && (
                  <p id="email-error" className="text-mexred text-xs mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal placeholder:text-charcoal/30 focus:border-terracotta outline-none transition-colors"
                  placeholder="(404) 555-0100"
                />
                {errors.phone && (
                  <p id="phone-error" className="text-mexred text-xs mt-1.5">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="guests" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Guests
                </label>
                <select
                  id="guests"
                  value={form.guests}
                  onChange={update("guests")}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal focus:border-terracotta outline-none transition-colors bg-white"
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={update("date")}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "date-error" : undefined}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal focus:border-terracotta outline-none transition-colors"
                />
                {errors.date && (
                  <p id="date-error" className="text-mexred text-xs mt-1.5">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="time" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Time
                </label>
                <input
                  id="time"
                  type="time"
                  value={form.time}
                  onChange={update("time")}
                  aria-invalid={!!errors.time}
                  aria-describedby={errors.time ? "time-error" : undefined}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal focus:border-terracotta outline-none transition-colors"
                />
                {errors.time && (
                  <p id="time-error" className="text-mexred text-xs mt-1.5">
                    {errors.time}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Message <span className="text-charcoal/40 font-normal">(optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  className="w-full rounded-lg border border-charcoal/15 px-4 py-3 text-charcoal placeholder:text-charcoal/30 focus:border-terracotta outline-none transition-colors resize-none"
                  placeholder="Celebrating a birthday, need a booth for a group, etc."
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto mt-7 inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-terracotta text-cream font-semibold text-sm sm:text-base hover:bg-mexred transition-colors duration-200"
            >
              Request Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
