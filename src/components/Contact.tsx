export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Contact info */}
          <div>
            <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
              Get in Touch
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-navy mb-6 leading-tight">
              Let&apos;s Find Your
              <br />
              Dream Home
            </h2>

            <div className="w-16 h-px bg-gold mb-10" />

            <div className="space-y-8">
              {/* Mexico phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gold"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-text-light text-xs tracking-wide uppercase mb-1">
                    Mexico
                  </p>
                  <a
                    href="tel:+526241417513"
                    className="font-body text-navy text-lg hover:text-gold transition-colors duration-300"
                  >
                    +52 (624) 141-7513
                  </a>
                </div>
              </div>

              {/* US phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gold"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-text-light text-xs tracking-wide uppercase mb-1">
                    United States
                  </p>
                  <a
                    href="tel:+19165877585"
                    className="font-body text-navy text-lg hover:text-gold transition-colors duration-300"
                  >
                    +1 (916) 587-7585
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gold"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-text-light text-xs tracking-wide uppercase mb-1">
                    Office
                  </p>
                  <p className="font-body text-navy text-base leading-relaxed">
                    Paseo del Pescador #2501
                    <br />
                    Plaza Pioneros, Local H-5
                    <br />
                    El Medano, Cabo San Lucas
                    <br />
                    B.C.S. 23453
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gold"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-body text-text-light text-xs tracking-wide uppercase mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:enrique@oceansideloscabos.com"
                    className="font-body text-navy text-lg hover:text-gold transition-colors duration-300"
                  >
                    enrique@oceansideloscabos.com
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/526241417513"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:bg-gold-light transition-colors duration-300 mt-4"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="bg-cream rounded-sm p-8 sm:p-10 lg:p-12">
            <h3 className="font-heading text-2xl text-navy mb-8">
              Send Us a Message
            </h3>

            <form action="#" className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block font-body text-text-dark text-sm font-medium mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-white border border-border rounded-sm font-body text-text-dark placeholder:text-text-light/50 focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block font-body text-text-dark text-sm font-medium mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-white border border-border rounded-sm font-body text-text-dark placeholder:text-text-light/50 focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block font-body text-text-dark text-sm font-medium mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-white border border-border rounded-sm font-body text-text-dark placeholder:text-text-light/50 focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Interest select */}
              <div>
                <label
                  htmlFor="interest"
                  className="block font-body text-text-dark text-sm font-medium mb-2"
                >
                  I&apos;m Interested In
                </label>
                <select
                  id="interest"
                  name="interest"
                  className="w-full px-4 py-3 bg-white border border-border rounded-sm font-body text-text-dark focus:outline-none focus:border-gold transition-colors duration-300 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_12px_center] bg-no-repeat"
                >
                  <option value="">Select an option</option>
                  <option value="buying">Buying</option>
                  <option value="selling">Selling</option>
                  <option value="investment">Investment</option>
                  <option value="vacation-rental">Vacation Rental</option>
                  <option value="land-development">Land / Development</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block font-body text-text-dark text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about what you're looking for..."
                  className="w-full px-4 py-3 bg-white border border-border rounded-sm font-body text-text-dark placeholder:text-text-light/50 focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gold text-navy font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:bg-gold-light transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
