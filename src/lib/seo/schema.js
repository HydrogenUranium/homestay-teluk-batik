import { buildCanonicalUrl } from "@/lib/utils/format";

// Only real profile links. Generic fallbacks such as https://www.facebook.com
// tell Google that the business "is" Facebook, which is wrong, so they are left out.
export function getSiteSocialLinks() {
  return [
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    process.env.NEXT_PUBLIC_TIKTOK_URL,
    process.env.NEXT_PUBLIC_X_URL,
  ].filter(Boolean);
}

export function getWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${buildCanonicalUrl("/")}#website`,
    url: buildCanonicalUrl("/"),
    name: "Homestay Teluk Batik",
    inLanguage: ["en-MY", "ms-MY"],
  };
}

export function getOrganizationSchema() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_URL;
  const sameAs = getSiteSocialLinks();

  return {
    "@type": "Organization",
    "@id": `${buildCanonicalUrl("/")}#organization`,
    name: "Homestay Teluk Batik",
    url: buildCanonicalUrl("/"),
    ...(email ? { email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(whatsapp
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "reservations",
              availableLanguage: ["English", "Malay"],
              url: whatsapp,
            },
          ],
        }
      : {}),
  };
}

export function getBreadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function getFaqSchema(faqItems, pageUrl) {
  return {
    "@type": "FAQPage",
    ...(pageUrl ? { "@id": `${pageUrl}#faq` } : {}),
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export const OG_IMAGE_PATH = "/og-homestay-teluk-batik.jpg";
export const OG_IMAGE_ALT = "Homestay Teluk Batik: two family homestays near Pantai Teluk Batik, Lumut, Perak";

export function getDefaultOpenGraph() {
  // A real photo as a JPG under 300 KB: WhatsApp, Facebook, X, Telegram,
  // LinkedIn and iMessage all show it. They do not show SVG previews.
  const url = buildCanonicalUrl(OG_IMAGE_PATH);
  return [
    {
      url,
      secureUrl: url,
      type: "image/jpeg",
      width: 1200,
      height: 630,
      alt: OG_IMAGE_ALT,
    },
  ];
}

const HOUSE_DETAILS = {
  "teluk-batik": { rooms: 3, bathrooms: 2 },
  "lekir-tanjung-kepah": { rooms: 2, bathrooms: 1 },
};

// One house as a holiday rental. Only confirmed facts: no guest count,
// no star rating, no reviews, no street address until the owner gives them.
export function getLodgingSchema(home) {
  const url = buildCanonicalUrl(home.detailPath || "/");
  const details = HOUSE_DETAILS[home.slug] || {};
  const images = (home.images || []).slice(0, 6).map((img) => (img.src.startsWith("http") ? img.src : buildCanonicalUrl(img.src)));
  return {
    "@type": ["LodgingBusiness", "VacationRental"],
    "@id": `${url}#lodging`,
    name: home.name,
    description: home.shortDescription?.en || home.shortDescription,
    url,
    image: images,
    hasMap: home.mapUrl,
    priceRange: `RM${home.pricePerNight} per night`,
    currenciesAccepted: "MYR",
    ...(details.rooms ? { numberOfRooms: details.rooms, numberOfBathroomsTotal: details.bathrooms } : {}),
    containedInPlace: { "@type": "Place", name: "Teluk Batik, Lumut, Perak" },
    address: {
      "@type": "PostalAddress",
      addressLocality: home.slug === "lekir-tanjung-kepah" ? "Lekir" : "Lumut",
      addressRegion: "Perak",
      addressCountry: "MY",
    },
    amenityFeature: (home.amenities?.en || []).map((item) => ({
      "@type": "LocationFeatureSpecification",
      name: item,
      value: true,
    })),
    brand: { "@id": `${buildCanonicalUrl("/")}#organization` },
    makesOffer: {
      "@type": "Offer",
      url,
      price: home.pricePerNight,
      priceCurrency: "MYR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: home.pricePerNight,
        priceCurrency: "MYR",
        unitText: "night",
      },
    },
  };
}
