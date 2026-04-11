import Image from "next/image";

export default function About() {
  const stats = [
    { value: "$30M+", label: "Career Sales" },
    { value: "TOP 20", label: "Agent in BCS" },
    { value: "50+", label: "Clients Served" },
  ];

  const credentials = [
    "Coldwell Banker President's Circle Award (2023)",
    "Ranked TOP 20 Real Estate Agents in BCS (2022)",
  ];

  return (
    <section id="about" className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Photo placeholder */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-sm border-2 border-gold/30 overflow-hidden">
              <Image
                src="/images/headshot.jpg"
                alt="Enrique Vazquez — Luxury Real Estate Agent in Los Cabos"
                width={500}
                height={667}
                className="h-full w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative gold corner accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/40 rounded-br-sm" />
          </div>

          {/* Right: Content */}
          <div>
            <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
              About Enrique
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-navy mb-6 leading-tight">
              The Most Interesting
              <br />
              Realtor in Cabo
            </h2>

            <div className="w-16 h-px bg-gold mb-8" />

            <p className="font-body text-text-dark/80 text-base sm:text-lg leading-relaxed mb-10">
              Enrique Vazquez is one of Los Cabos&apos; most accomplished luxury
              real estate professionals, with over $30 million in career sales
              and a track record that places him among the top agents in all of
              Baja California Sur. Born and raised in Cabo San Lucas, Enrique
              brings a rare combination of deep local knowledge, institutional
              training, and genuine passion for the region that no transplant
              agent can replicate.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center sm:text-left border-l-2 border-gold/30 pl-4"
                >
                  <div className="font-heading text-2xl sm:text-3xl text-navy mb-1">
                    {stat.value}
                  </div>
                  <div className="font-body text-text-light text-xs sm:text-sm tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials */}
            <div className="mb-10 space-y-3">
              {credentials.map((credential) => (
                <div key={credential} className="flex items-start gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-gold mt-0.5 shrink-0"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="font-body text-text-dark/80 text-sm sm:text-base">
                    {credential}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-gold text-navy font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:bg-gold-light transition-colors duration-300"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
