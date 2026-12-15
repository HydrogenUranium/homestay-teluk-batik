import { toJsonLd } from "@/lib/seo/jsonld";
import SitePage from "@/components/site/SitePage";
import FaqPageBody from "@/components/site/FaqPageBody";
import { faqSchemaItems } from "@/lib/site/faq";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/utils/format";
import { getBreadcrumbSchema, getFaqSchema, getOrganizationSchema, getWebsiteSchema } from "@/lib/seo/schema";

export const metadata = createPageMetadata({
  title: { absolute: "FAQ Homestay Teluk Batik | Booking, Availability, Location & Nearby Attractions" },
  description:
    "Soalan lazim untuk homestay Teluk Batik dan homestay Lumut: cara tempah, semakan tarikh, kemudahan rumah, serta maklumat kawasan berhampiran.",
  pathname: "/faq",
});

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getWebsiteSchema(),
      getOrganizationSchema(),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
      ]),
      getFaqSchema(faqSchemaItems("en"), buildCanonicalUrl("/faq")),
    ],
  };

  return (
    <SitePage>
      <FaqPageBody />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }} />
    </SitePage>
  );
}
