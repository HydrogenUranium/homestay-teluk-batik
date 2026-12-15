import { renderHousePage } from "@/components/site/houseRoute";
import { createPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: { absolute: "Homestay Lekir Tanjung Kepah | Easy Access to Teluk Batik, Lumut & Bukit 300" },
  description:
    "Homestay Lekir Tanjung Kepah untuk trip santai sekitar Lumut, Teluk Batik dan Bukit 300. 2 bilik tidur, ruang BBQ luar, RM200 semalam. Sesuai untuk keluarga kecil dan pasangan.",
  pathname: "/homestay-lekir-tanjung-kepah",
});

export default function HomestayLekirPage() {
  return renderHousePage(
    "lekir-tanjung-kepah",
    {
      en: "Homestay Lekir Tanjung Kepah for a Lumut weekend or transit stay",
      bm: "Homestay Lekir Tanjung Kepah untuk hujung minggu atau transit di Lumut",
    },
    {
      en: "A bright, modern whole house with 2 bedrooms and an outdoor BBQ space, with easy access to Teluk Batik beach, Bukit 300 and the rest of Manjung.",
      bm: "Rumah moden yang terang dengan 2 bilik tidur dan ruang BBQ luar, mudah ke Pantai Teluk Batik, Bukit 300 dan kawasan Manjung.",
    },
  );
}
