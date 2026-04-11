import Image from "next/image";
import { fetchLiveProperties, type Property } from "@/lib/properties";

export default async function FeaturedProperties() {
  const properties = await fetchLiveProperties();

  return (
    <section id="properties" className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
            Exclusive Listings
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-navy mb-6">
            Featured Properties
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="font-body text-text-light text-base sm:text-lg max-w-2xl mx-auto">
            From oceanfront estates to golf course villas, discover exceptional
            properties across Los Cabos.
          </p>
        </div>

        {/* Property grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property: Property) => (
            <a
              key={property.slug}
              href={property.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white border border-border rounded-sm overflow-hidden hover:shadow-xl hover:shadow-navy/5 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Property image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                {property.image ? (
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-ocean/40 via-navy/30 to-gold/20" />
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors duration-500" />
                {/* Price badge */}
                <div className="absolute top-4 left-4 bg-navy/80 backdrop-blur-sm px-4 py-1.5 rounded-sm">
                  <span className="font-heading text-gold text-lg">
                    {property.price}
                  </span>
                </div>
                {/* Location badge */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm">
                  <span className="font-body text-navy text-xs tracking-wide uppercase">
                    {property.location}
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-6">
                <h3 className="font-heading text-xl text-navy mb-2 group-hover:text-ocean transition-colors duration-300">
                  {property.name}
                </h3>
                <p className="font-body text-text-light text-sm mb-4">
                  {property.details}
                </p>
                <div className="flex items-center gap-2 text-gold font-body text-sm font-medium tracking-wide uppercase group-hover:gap-3 transition-all duration-300">
                  <span>View Details</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Gold accent bar on hover */}
              <div className="h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="https://enriquevazquez.oceansideloscabos.com/mls"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-navy text-white font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:bg-navy-light transition-colors duration-300 group"
          >
            <span>View All Properties</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
