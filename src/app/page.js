import { toJsonLd } from "@/lib/seo/jsonld";
import SitePage from "@/components/site/SitePage";
import { BookingProvider } from "@/components/site/Booking";
import Hero from "@/components/site/Hero";
import Houses from "@/components/site/Houses";
import Guides from "@/components/site/Guides";
import KnowFaq from "@/components/site/KnowFaq";
import Wave from "@/components/site/Wave";
import { getHomestayContent } from "@/lib/data/provider";
import { faqSchemaItems } from "@/lib/site/faq";
import { buildCanonicalUrl } from "@/lib/utils/format";
import { getBreadcrumbSchema, getFaqSchema, getOrganizationSchema, getWebsiteSchema, getLodgingSchema } from "@/lib/seo/schema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: { absolute: "Homestay Teluk Batik & Lumut | Family Stay Near Pantai Teluk Batik" },
  description:
    "Website rasmi Homestay Teluk Batik dan Homestay Lekir Tanjung Kepah. Dua rumah penuh untuk keluarga dekat Pantai Teluk Batik, Lumut. Dari RM200 semalam, tempah melalui WhatsApp.",
  pathname: "/",
});

const HERO_IMAGE = {
  src: "/images/homestays/lekir-tanjung-kepah/IMG-20250717-WA0059.jpg",
  alt: "Homestay Lekir Tanjung Kepah, a white house under blue sky with palm trees",
};

export default async function HomePage() {
  const homestays = await getHomestayContent();
  const homes = homestays.map((home) => ({
    ...home,
    images: home.images.filter((img) => img.src !== HERO_IMAGE.src),
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getWebsiteSchema(),
      getOrganizationSchema(),
      getBreadcrumbSchema([{ name: "Home", path: "/" }]),
      getFaqSchema(faqSchemaItems("en").slice(0, 5), buildCanonicalUrl("/")),
      ...homestays.map((home) => getLodgingSchema(home)),
    ],
  };

  return (
    <SitePage overHero datesHref="#plan">
      <BookingProvider>
        <Hero image={HERO_IMAGE} />
        <Houses homes={homes} />
      </BookingProvider>
      <Wave kind="toMist" />
      <Guides />
      <Wave kind="toBg" />
      <KnowFaq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }} />
    </SitePage>
  );
}
