import Image from "next/image";

interface Neighborhood {
  name: string;
  description: string;
  image: string;
}

const neighborhoods: Neighborhood[] = [
  {
    name: "Pedregal de Cabo San Lucas",
    description:
      "Exclusive oceanfront estates and hillside villas with panoramic Pacific views.",
    image: "/images/neighborhood-pedregal.jpg",
  },
  {
    name: "Quivira Los Cabos",
    description:
      "Resort-style living with Jack Nicklaus golf and private beach access.",
    image: "/images/neighborhood-quivira.jpg",
  },
  {
    name: "Diamante",
    description:
      "Luxury condos, villas, and Tiger Woods-designed golf course with crystal lagoons.",
    image: "/images/neighborhood-diamante.jpg",
  },
  {
    name: "Cabo Bello",
    description:
      "Gated ocean-view residences along the Tourist Corridor.",
    image: "/images/neighborhood-cabo-bello.jpg",
  },
  {
    name: "San Jose del Cabo",
    description:
      "Historic downtown, art district, and emerging luxury developments.",
    image: "/images/neighborhood-san-jose.jpg",
  },
  {
    name: "Tourist Corridor",
    description:
      "Oceanfront estates between Cabo San Lucas and San Jose del Cabo.",
    image: "/images/neighborhood-corridor.jpg",
  },
];

export default function Neighborhoods() {
  return (
    <section id="neighborhoods" className="bg-navy py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
            Explore
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            Los Cabos Neighborhoods
          </h2>
          <div className="w-16 h-px bg-gold mx-auto" />
        </div>

        {/* Neighborhood grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {neighborhoods.map((neighborhood) => (
            <a
              key={neighborhood.name}
              href="https://enriquevazquez.oceansideloscabos.com/home-search/listings"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-sm overflow-hidden border border-gold/20 hover:border-gold/50 transition-all duration-500 block"
            >
              {/* Neighborhood photo */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={neighborhood.image}
                  alt={neighborhood.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/10 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 bg-navy-light/50">
                <h3 className="font-heading text-xl text-white mb-3 group-hover:text-gold transition-colors duration-300">
                  {neighborhood.name}
                </h3>
                <p className="font-body text-white/60 text-sm leading-relaxed mb-4">
                  {neighborhood.description}
                </p>
                <span className="inline-flex items-center gap-2 text-gold font-body text-sm font-medium tracking-wide uppercase group-hover:gap-3 transition-all duration-300">
                  Browse Properties
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>

              {/* Gold accent bar */}
              <div className="h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
