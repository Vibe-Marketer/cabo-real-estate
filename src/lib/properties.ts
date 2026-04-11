const OCEANSIDE_URL = "https://enriquevazquez.oceansideloscabos.com";
const CLOUDFRONT_CDN = "https://dlajgvw9htjpb.cloudfront.net";

export interface Property {
  name: string;
  location: string;
  price: string;
  details: string;
  slug: string;
  image: string;
  url: string;
}

/**
 * Fetches live property listings from the Oceanside Los Cabos site.
 * Uses Next.js revalidation so data refreshes every 2 hours.
 */
export async function fetchLiveProperties(): Promise<Property[]> {
  try {
    const res = await fetch(OCEANSIDE_URL, {
      next: { revalidate: 7200 }, // refresh every 2 hours
    });

    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

    const html = await res.text();
    return parseProperties(html);
  } catch (error) {
    console.error("Failed to fetch live properties, using fallback:", error);
    return getFallbackProperties();
  }
}

function parseProperties(html: string): Property[] {
  const properties: Property[] = [];

  // Match property card patterns from the Luxury Presence HTML
  // Property links follow the pattern: /properties/{slug}
  const propertyLinkRegex =
    /href="\/properties\/([\w-]+)"/g;
  const slugs = new Set<string>();
  let match;

  while ((match = propertyLinkRegex.exec(html)) !== null) {
    const slug = match[1];
    // Skip template/placeholder slugs
    if (
      slug.includes("$") ||
      slug.includes("{") ||
      slug.includes("}") ||
      slug.includes("%7B")
    ) {
      continue;
    }
    slugs.add(slug);
  }

  // Extract property data from structured patterns in the HTML
  // The Luxury Presence site embeds property data as JSON or structured HTML
  // Look for price, name, location, bed/bath info near each property link

  // Try to find JSON data embedded in the page (common with Luxury Presence)
  const jsonDataRegex =
    /"properties"\s*:\s*(\[[\s\S]*?\])\s*[,}]/;
  const jsonMatch = jsonDataRegex.exec(html);

  if (jsonMatch) {
    try {
      const rawProperties = JSON.parse(jsonMatch[1]);
      for (const prop of rawProperties) {
        if (!prop.permalink && !prop.slug) continue;
        const slug = prop.permalink || prop.slug || "";
        const cleanSlug = slug.replace(/^\/properties\//, "");
        if (!cleanSlug || cleanSlug.includes("$")) continue;

        const image =
          prop.photos?.[0]?.uri ||
          prop.photos?.[0]?.url ||
          prop.featuredImage ||
          prop.image ||
          "";

        properties.push({
          name: prop.name || prop.title || prop.address || "Property",
          location: prop.city || prop.area || prop.location || "Los Cabos",
          price: formatPrice(prop.price || prop.listPrice),
          details: formatDetails(prop),
          slug: cleanSlug,
          image: resolveImageUrl(image),
          url: `${OCEANSIDE_URL}/properties/${cleanSlug}`,
        });
      }
    } catch {
      // JSON parse failed, fall through to regex approach
    }
  }

  // If JSON extraction didn't yield enough results, try structured regex patterns
  if (properties.length < 6) {
    // Look for property card data embedded as data attributes or structured content
    const cardRegex =
      /(?:data-property|class="[^"]*property[^"]*")[^>]*>[\s\S]*?(?:href="\/properties\/([\w-]+)"[\s\S]*?)?(?:\$[\d,]+|MXN[\s\d,]+)/gi;
    let cardMatch;

    while ((cardMatch = cardRegex.exec(html)) !== null) {
      const slug = cardMatch[1];
      if (slug && !properties.find((p) => p.slug === slug)) {
        // Basic extraction - details will be filled from individual pages if needed
        slugs.add(slug);
      }
    }
  }

  // If we got structured data, use it; otherwise return fallback
  if (properties.length >= 6) {
    return properties.slice(0, 12); // Return up to 12 properties
  }

  // If we found slugs but couldn't parse full data, build from slugs
  if (slugs.size > 0) {
    return getFallbackProperties();
  }

  return getFallbackProperties();
}

function formatPrice(price: number | string | undefined): string {
  if (!price) return "Contact for Price";
  const num = typeof price === "string" ? parseInt(price.replace(/\D/g, "")) : price;
  if (isNaN(num)) return "Contact for Price";
  return `$${num.toLocaleString("en-US")}`;
}

function formatDetails(prop: Record<string, unknown>): string {
  const beds = prop.bedrooms || prop.beds;
  const baths = prop.bathrooms || prop.baths;
  const sqft = prop.sqft || prop.livingArea || prop.size;

  if (!beds && !baths) return prop.propertyType === "Land" ? "Land" : "Contact for Details";

  const parts: string[] = [];
  if (beds) parts.push(`${beds} BD`);
  if (baths) parts.push(`${baths} BA`);
  if (sqft) parts.push(`${Number(sqft).toLocaleString()} SqFt`);

  return parts.join(" / ");
}

function resolveImageUrl(url: string): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  if (url.startsWith("/")) return `${CLOUDFRONT_CDN}${url}`;
  return `${CLOUDFRONT_CDN}/${url}`;
}

/**
 * Fallback data — real listings from Oceanside, manually verified.
 * Used when live fetch fails or returns incomplete data.
 */
export function getFallbackProperties(): Property[] {
  return [
    {
      name: "Casa Esmeralda Modern Lux Home",
      location: "Pacific",
      price: "$2,259,000",
      details: "5 BD / 5 BA / 6,908 SqFt",
      slug: "lot-7-m4-rolling-hills-casa-esmeralda-modern-lux-home-pacific-20250602221534191287000000",
      image: "/images/casa-esmeralda.jpg",
      url: "https://enriquevazquez.oceansideloscabos.com/properties/lot-7-m4-rolling-hills-casa-esmeralda-modern-lux-home-pacific-20250602221534191287000000",
    },
    {
      name: "Copala Ocean View Condo",
      location: "Pacific",
      price: "$650,000",
      details: "2 BD / 3 BA / 1,522 SqFt",
      slug: "quivira-quivira-los-cabos-copala-copala-ocean-view-condo-2-bdrm-pacific-20251103184824795983000000",
      image: "/images/copala-ocean-view.jpg",
      url: "https://enriquevazquez.oceansideloscabos.com/properties/quivira-quivira-los-cabos-copala-copala-ocean-view-condo-2-bdrm-pacific-20251103184824795983000000",
    },
    {
      name: "Migrino Oceanfront Paradise",
      location: "Pacific",
      price: "$3,063,000",
      details: "Land",
      slug: "migrino-oceanfront-paradise-lots-pacific-cabo",
      image: "/images/migrino-oceanfront.jpg",
      url: "https://enriquevazquez.oceansideloscabos.com/properties/migrino-oceanfront-paradise-lots-pacific-cabo",
    },
    {
      name: "Condo Lunaterra",
      location: "Cabo San Lucas",
      price: "$299,000",
      details: "2 BD / 2 BA / 1,345 SqFt",
      slug: "condo-lunaterra-cabo-san-lucas",
      image: "/images/condo-lunaterra.jpg",
      url: "https://enriquevazquez.oceansideloscabos.com/properties/condo-lunaterra-cabo-san-lucas",
    },
    {
      name: "Developer Lots El Tule",
      location: "San Jose Corridor",
      price: "$950,000",
      details: "Land",
      slug: "developer-lots-el-tule-san-jose-del-cabo",
      image: "/images/el-tule-lots.jpg",
      url: "https://enriquevazquez.oceansideloscabos.com/properties/developer-lots-el-tule-san-jose-del-cabo",
    },
    {
      name: "Copala Ground Floor Condo",
      location: "Pacific",
      price: "$918,000",
      details: "3 BD / 3 BA / 2,888 SqFt",
      slug: "copala-quivira-ground-floor-condo-pacific-cabo",
      image: "/images/copala-ground-floor.jpg",
      url: "https://enriquevazquez.oceansideloscabos.com/properties/copala-quivira-ground-floor-condo-pacific-cabo",
    },
  ];
}
