import { toJsonLd } from "@/lib/seo/jsonld";
import SitePage from "@/components/site/SitePage";
import GuidesIndex from "@/components/site/GuidesIndex";
import { attractionGuides } from "@/lib/seo/content";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/utils/format";
import { getBreadcrumbSchema, getOrganizationSchema, getWebsiteSchema } from "@/lib/seo/schema";

export const metadata = createPageMetadata({
  title: { absolute: "Nearby Attractions from Teluk Batik Homestay | Lumut, Marina Island, Bukit 300 & Pangkor Route" },
  description:
    "Panduan tempat menarik berhampiran Teluk Batik dan Lumut termasuk Marina Island, feri ke Pulau Pangkor, Bukit 300, Lumut Bay Waterpark dan Lumut Waterfront. Harga dan waktu disemak.",
  pathname: "/nearby-attractions",
});

export default function NearbyAttractionsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getWebsiteSchema(),
      getOrganizationSchema(),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Nearby Attractions", path: "/nearby-attractions" },
      ]),
      {
        "@type": "ItemList",
        name: "Things to do near Teluk Batik and Lumut",
        itemListElement: attractionGuides.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: guide.title,
          url: buildCanonicalUrl(`/nearby-attractions/${guide.slug}`),
        })),
      },
    ],
  };

  return (
    <SitePage>
      <GuidesIndex />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }} />
    </SitePage>
  );
}
