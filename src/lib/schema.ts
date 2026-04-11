export interface PropertyData {
  name: string;
  description: string;
  url: string;
  image: string;
  price: number;
  priceCurrency?: string;
  bedrooms?: number;
  bathrooms?: number;
  floorSize?: number;
  floorSizeUnit?: string;
  address: {
    street?: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
  };
  latitude?: number;
  longitude?: number;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

const SITE_URL = "https://enriquevazquez.com";
const AGENT_NAME = "Enrique Vazquez";
const BROKERAGE = "Oceanside Realty Group";

export function getRealEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: AGENT_NAME,
    description:
      "Luxury real estate specialist in Los Cabos, Mexico. Helping clients find their dream properties in Cabo San Lucas, San Jose del Cabo, and the East Cape corridor.",
    url: SITE_URL,
    telephone: ["+526241417513", "+19165877585"],
    email: "enrique@oceansideloscabos.com",
    image: `${SITE_URL}/images/enrique-vazquez.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Paseo del Pescador #2501 Plaza Pioneros, Local H-5, El Medano",
      addressLocality: "Cabo San Lucas",
      addressRegion: "Baja California Sur",
      postalCode: "23453",
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.8905,
      longitude: -109.9167,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Cabo San Lucas",
        containedInPlace: {
          "@type": "State",
          name: "Baja California Sur",
        },
      },
      {
        "@type": "City",
        name: "San Jose del Cabo",
      },
      {
        "@type": "Place",
        name: "Los Cabos Corridor",
      },
    ],
    worksFor: {
      "@type": "RealEstateAgent",
      name: BROKERAGE,
    },
    knowsAbout: [
      "Luxury Real Estate",
      "Cabo San Lucas Properties",
      "Beachfront Villas",
      "Los Cabos Investment Properties",
      "Mexican Real Estate Law",
      "Fideicomiso (Bank Trust)",
    ],
    sameAs: [
      "https://www.youtube.com/@enriquevazquezrealestate",
      "https://www.instagram.com/themostinterestingincabo",
      "https://www.facebook.com/oceansideloscabos/",
      "https://www.linkedin.com/in/enrique-vazquez-a7a333228/",
      "https://www.tiktok.com/@enriquevazquez001",
      "https://x.com/Oceansidecabo",
      "https://wa.me/526241417513",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${AGENT_NAME} | Luxury Real Estate in Los Cabos`,
    url: SITE_URL,
    description:
      "Discover luxury real estate in Los Cabos with Enrique Vazquez. Exclusive beachfront villas, condos, and investment properties in Cabo San Lucas and San Jose del Cabo.",
    publisher: {
      "@type": "RealEstateAgent",
      name: AGENT_NAME,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/properties?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BROKERAGE,
    description:
      "Premier luxury real estate brokerage serving Los Cabos, Mexico. Specializing in beachfront villas, resort condominiums, and investment properties.",
    url: SITE_URL,
    telephone: "+526241417513",
    image: `${SITE_URL}/images/oceanside-realty-group.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Paseo del Pescador #2501 Plaza Pioneros, Local H-5, El Medano",
      addressLocality: "Cabo San Lucas",
      addressRegion: "Baja California Sur",
      postalCode: "23453",
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.8905,
      longitude: -109.9167,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "15:00",
      },
    ],
    priceRange: "$$$",
    currenciesAccepted: "USD, MXN",
    paymentAccepted: "Cash, Wire Transfer",
  };
}

export function getPropertySchema(property: PropertyData) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.name,
    description: property.description,
    url: property.url,
    image: property.image,
    datePosted: new Date().toISOString().split("T")[0],
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: property.priceCurrency || "USD",
      availability: "https://schema.org/InStock",
    },
    ...(property.floorSize && {
      floorSize: {
        "@type": "QuantitativeValue",
        value: property.floorSize,
        unitCode: property.floorSizeUnit || "SQF",
      },
    }),
    ...(property.bedrooms && {
      numberOfRooms: property.bedrooms,
    }),
    ...(property.bathrooms && {
      numberOfBathroomsTotal: property.bathrooms,
    }),
    address: {
      "@type": "PostalAddress",
      ...(property.address.street && {
        streetAddress: property.address.street,
      }),
      addressLocality: property.address.city,
      addressRegion: property.address.state,
      addressCountry: property.address.country,
      ...(property.address.postalCode && {
        postalCode: property.address.postalCode,
      }),
    },
    ...(property.latitude &&
      property.longitude && {
        geo: {
          "@type": "GeoCoordinates",
          latitude: property.latitude,
          longitude: property.longitude,
        },
      }),
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
