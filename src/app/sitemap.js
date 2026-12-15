import { buildCanonicalUrl } from "@/lib/utils/format";
import { attractionGuides } from "@/lib/seo/content";
import { getGuideCard, GUIDES_CHECKED_ON } from "@/lib/site/guides";
import { HOMESTAYS } from "@/lib/data/homestays";

// Real dates, not "now": Google trusts lastModified only when it changes with the content.
const SITE_UPDATED = "2026-12-15";

export default function sitemap() {
  const abs = (src) => buildCanonicalUrl(src);
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly", images: [abs("/images/homestays/lekir-tanjung-kepah/IMG-20250717-WA0059.jpg")] },
    ...HOMESTAYS.map((home) => ({
      path: home.detailPath,
      priority: 0.9,
      changeFrequency: "weekly",
      images: home.defaultImages.slice(0, 6).map((img) => abs(img.src)),
    })),
    { path: "/nearby-attractions", priority: 0.8, changeFrequency: "monthly", lastModified: GUIDES_CHECKED_ON },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    ...attractionGuides.map((guide) => {
      const card = getGuideCard(guide.slug);
      return {
        path: `/nearby-attractions/${guide.slug}`,
        priority: 0.7,
        changeFrequency: "monthly",
        lastModified: GUIDES_CHECKED_ON,
        images: card?.photo ? [abs(card.photo.src)] : undefined,
      };
    }),
  ];

  return pages.map(({ path, priority, changeFrequency, lastModified, images }) => ({
    url: buildCanonicalUrl(path),
    lastModified: new Date(lastModified || SITE_UPDATED),
    changeFrequency,
    priority,
    ...(images?.length ? { images } : {}),
  }));
}
