import { toJsonLd } from "@/lib/seo/jsonld";
import { notFound } from "next/navigation";
import SitePage from "@/components/site/SitePage";
import GuideDetail from "@/components/site/GuideDetail";
import { attractionGuides } from "@/lib/seo/content";
import { getGuideCard, GUIDES_CHECKED_ON } from "@/lib/site/guides";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/utils/format";
import { getBreadcrumbSchema, getOrganizationSchema, getWebsiteSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return attractionGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = attractionGuides.find((item) => item.slug === slug);
  if (!guide) return {};
  return createPageMetadata({
    title: { absolute: `${guide.title} | Nearby Guide for Teluk Batik & Lumut Homestay Guests` },
    description: `${guide.subtitle}. Panduan praktikal untuk tetamu homestay di Teluk Batik, Lumut dan Manjung.`,
    pathname: `/nearby-attractions/${guide.slug}`,
    type: "article",
  });
}

export default async function NearbyAttractionDetailPage({ params }) {
  const { slug } = await params;
  const guide = attractionGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  const card = getGuideCard(slug);
  const related = attractionGuides.filter((item) => item.slug !== slug).map((g) => getGuideCard(g.slug)).filter(Boolean).slice(0, 3);
  const url = buildCanonicalUrl(`/nearby-attractions/${guide.slug}`);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getWebsiteSchema(),
      getOrganizationSchema(),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Nearby Attractions", path: "/nearby-attractions" },
        { name: guide.title, path: `/nearby-attractions/${guide.slug}` },
      ]),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: `${guide.title}: panduan untuk tetamu homestay Teluk Batik`,
        description: guide.subtitle,
        inLanguage: "ms-MY",
        mainEntityOfPage: url,
        dateModified: GUIDES_CHECKED_ON,
        ...(card?.photo ? { image: buildCanonicalUrl(card.photo.src) } : {}),
        author: { "@id": `${buildCanonicalUrl("/")}#organization` },
        publisher: { "@id": `${buildCanonicalUrl("/")}#organization` },
        about: { "@type": "TouristAttraction", name: guide.title, address: { "@type": "PostalAddress", addressLocality: "Lumut", addressRegion: "Perak", addressCountry: "MY" } },
      },
    ],
  };

  return (
    <SitePage>
      <GuideDetail guide={guide} card={card} related={related} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }} />
    </SitePage>
  );
}
