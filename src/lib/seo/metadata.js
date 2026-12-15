import { buildCanonicalUrl } from "@/lib/utils/format";
import { getDefaultOpenGraph, OG_IMAGE_PATH } from "./schema";

const SITE_NAME = "Homestay Teluk Batik";

// Full share tags on every page, so a link pasted into WhatsApp, Facebook, X,
// Telegram, LinkedIn or iMessage shows the picture, title and description.
export function createPageMetadata({ title, description, pathname, keywords, type = "website" }) {
  const canonical = buildCanonicalUrl(pathname);
  const plainTitle = typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical },
    openGraph: {
      title: plainTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: "ms_MY",
      alternateLocale: ["en_MY"],
      images: getDefaultOpenGraph(),
    },
    twitter: {
      card: "summary_large_image",
      title: plainTitle,
      description,
      images: [{ url: buildCanonicalUrl(OG_IMAGE_PATH), alt: getDefaultOpenGraph()[0].alt }],
    },
  };
}
