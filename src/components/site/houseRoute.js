import { toJsonLd } from "@/lib/seo/jsonld";
import { notFound } from "next/navigation";
import SitePage from "./SitePage";
import { BookingProvider } from "./Booking";
import HouseDetail from "./HouseDetail";
import { getHomestayContent } from "@/lib/data/provider";
import { getBreadcrumbSchema, getLodgingSchema, getOrganizationSchema, getWebsiteSchema } from "@/lib/seo/schema";

export async function renderHousePage(slug, heading, lead) {
  const homestays = await getHomestayContent();
  const home = homestays.find((item) => item.slug === slug);
  if (!home) notFound();
  const other = homestays.find((item) => item.slug !== slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getWebsiteSchema(),
      getOrganizationSchema(),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: home.name, path: home.detailPath },
      ]),
      getLodgingSchema(home),
    ],
  };

  return (
    <SitePage datesHref="#plan" from={home.pricePerNight}>
      <BookingProvider initialHouse={slug}>
        <HouseDetail home={home} other={other} heading={heading} lead={lead} />
      </BookingProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }} />
    </SitePage>
  );
}
