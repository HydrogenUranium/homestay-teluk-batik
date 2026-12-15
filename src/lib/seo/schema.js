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

export function getFaqSchema(faqItems) {
  return {
    "@type": "FAQPage",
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

export function getDefaultOpenGraph() {
  return [
    {
      // WhatsApp and Facebook do not show SVG previews, so this is a real photo.
      url: buildCanonicalUrl("/branding/og-homestay.jpg"),
      width: 1200,
      height: 630,
      alt: "Homestay Teluk Batik and Homestay Lekir Tanjung Kepah",
    },
  ];
}
