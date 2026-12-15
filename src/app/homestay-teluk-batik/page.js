import { renderHousePage } from "@/components/site/houseRoute";
import { createPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: { absolute: "Homestay Teluk Batik | Stay Near Pantai Teluk Batik, Marina Island & Lumut" },
  description:
    "Homestay Teluk Batik untuk family stay berhampiran Pantai Teluk Batik, Lumut, Marina Island dan laluan Pulau Pangkor. 3 bilik tidur, 2 bilik air, RM250 semalam. Semak tarikh kosong.",
  pathname: "/homestay-teluk-batik",
});

export default function HomestayTelukBatikPage() {
  return renderHousePage(
    "teluk-batik",
    { en: "Homestay Teluk Batik in Lumut for a family beach stay", bm: "Homestay Teluk Batik di Lumut untuk percutian pantai keluarga" },
    {
      en: "A whole house with 3 bedrooms and 2 bathrooms, a short drive from Pantai Teluk Batik, with easy access to Lumut town, Marina Island and the ferry to Pulau Pangkor.",
      bm: "Sebuah rumah penuh dengan 3 bilik tidur dan 2 bilik air, dekat dengan Pantai Teluk Batik, mudah ke bandar Lumut, Marina Island dan feri ke Pulau Pangkor.",
    },
  );
}
