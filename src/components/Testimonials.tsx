"use client";

import { useState, useCallback } from "react";

interface Testimonial {
  name: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Mark P.",
    quote:
      "Enrique is very knowledgeable and thorough. I highly recommend him.",
  },
  {
    name: "Leslie P.",
    quote:
      "My husband and I just purchased a wonderful two-bedroom condo in the heart of Cabo San Lucas. Our agent, Enrique Vazquez, truly is 'The Most Interesting Realtor in Cabo.' He provided excellent service and has been tremendous.",
  },
  {
    name: "Robert & Diana M.",
    quote:
      "We searched for beachfront property in Los Cabos for over a year with two different agents before meeting Enrique. Within three weeks he found us exactly what we were looking for at Copala in Quivira. His knowledge of the local market is unmatched.",
  },
  {
    name: "James K.",
    quote:
      "As a first-time international buyer, I had a lot of concerns about purchasing property in Mexico. Enrique walked me through every step. I ended up with a beautiful condo at Vista Mare for well under asking price.",
  },
  {
    name: "Sarah & Tom W.",
    quote:
      "Enrique helped us sell our home in Pedregal in just 45 days, in a market where similar properties were sitting for months. His marketing was excellent. We got 97% of our asking price.",
  },
  {
    name: "Michelle & David L.",
    quote:
      "Enrique provided us with a detailed ROI analysis for every property we considered. He did not just sell us a condo, he helped us build a business plan. Our unit has been generating consistent rental income since day one.",
  },
  {
    name: "Joaquin Senosiain",
    quote:
      "You won't find a harder working individual to sell your home. Would definitely recommend and would use him again in a heart beat.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  }, []);

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className="bg-cream py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
            Client Reviews
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-navy mb-6">
            What Our Clients Say
          </h2>
          <div className="w-16 h-px bg-gold mx-auto" />
        </div>

        {/* Testimonial card */}
        <div className="relative bg-white rounded-sm shadow-lg shadow-navy/5 px-8 sm:px-16 py-12 sm:py-16 text-center">
          {/* Large quote mark */}
          <div className="absolute top-6 left-8 sm:left-12">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gold/20"
            >
              <path
                d="M11 7H7a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H6M21 7h-4a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Quote text */}
          <blockquote className="font-heading text-xl sm:text-2xl lg:text-3xl text-navy leading-relaxed mb-8 italic">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          {/* Gold divider */}
          <div className="w-12 h-px bg-gold mx-auto mb-6" />

          {/* Author */}
          <cite className="not-italic">
            <span className="font-body text-gold font-semibold text-sm tracking-wide uppercase">
              {testimonial.name}
            </span>
          </cite>

          {/* Navigation arrows */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all duration-300"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2 bg-gold"
                      : "w-2 h-2 bg-gold/30 hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all duration-300"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
