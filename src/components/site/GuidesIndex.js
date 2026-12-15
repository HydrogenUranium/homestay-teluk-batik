"use client";

import { GUIDE_CARDS } from "@/lib/site/guides";
import Crumbs from "./Crumbs";
import { GuideCard } from "./Guides";
import { useCopy } from "./useCopy";

export default function GuidesIndex() {
  const { c } = useCopy();
  return (
    <>
      <section className="ptop">
        <div className="wrap">
          <Crumbs
            items={[
              { name: { en: "Home", bm: "Utama" }, href: "/" },
              { name: { en: "Local guide", bm: "Panduan tempatan" }, href: "/nearby-attractions" },
            ]}
          />
          <h1 style={{ maxWidth: "20ch" }}>{c.guidesPage.title}</h1>
          <p className="lead">{c.guidesPage.intro}</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 8 }}>
        <div className="wrap ggrid">
          {GUIDE_CARDS.map((card, i) => (
            <GuideCard key={card.slug} card={card} index={i} headingLevel="h2" />
          ))}
        </div>
      </section>
    </>
  );
}
