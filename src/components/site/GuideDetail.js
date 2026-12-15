"use client";

import Image from "next/image";
import Link from "next/link";
import { pick } from "@/lib/site/guides";
import Crumbs from "./Crumbs";
import { GuideCard } from "./Guides";
import { useCopy } from "./useCopy";

export default function GuideDetail({ guide, card, related }) {
  const { c, language } = useCopy();
  const g = c.guidePage;
  const sections = [
    [g.overview, guide.intro],
    [g.why, guide.whyVisit],
    [g.base, guide.practicalBase],
    [g.suits, guide.suits],
    [g.plan, guide.useCase],
  ];
  return (
    <>
      <section className="ptop">
        <div className="wrap">
          <Crumbs
            items={[
              { name: { en: "Home", bm: "Utama" }, href: "/" },
              { name: { en: "Local guide", bm: "Panduan tempatan" }, href: "/nearby-attractions" },
              { name: guide.title, href: `/nearby-attractions/${guide.slug}` },
            ]}
          />
          <h1>{guide.title}</h1>
          <p className="lead" lang="ms">
            {guide.subtitle}
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 8 }}>
        <div className="wrap cols">
          <div style={{ display: "grid", gap: 24 }}>
            {card?.photo ? (
              <figure className="gphoto rv" style={{ margin: 0 }}>
                <Image src={card.photo.src} alt={card.photo.alt} width={960} height={640} sizes="(min-width: 960px) 640px, 100vw" priority />
                <figcaption>
                  {g.photo}:{" "}
                  {card.photo.source ? (
                    <a href={card.photo.source} target="_blank" rel="noopener">
                      {pick(card.photo.credit, language)}
                    </a>
                  ) : (
                    pick(card.photo.credit, language)
                  )}
                </figcaption>
              </figure>
            ) : null}
            <div className="prose rv" lang="ms">
              {sections.map(([title, text]) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
          {card ? (
            <aside className="facts-box rv">
              <h2>{g.facts}</h2>
              <ul>
                {card.facts.map((f) => (
                  <li key={f.en}>{pick(f, language)}</li>
                ))}
              </ul>
              <p className="src">{g.checked}</p>
              {card.sources.length ? (
                <p className="src">
                  {g.sources}:{" "}
                  {card.sources.map((s, i) => (
                    <span key={s.name}>
                      {s.url ? (
                        <a href={s.url} target="_blank" rel="noopener nofollow">
                          {s.name}
                        </a>
                      ) : (
                        s.name
                      )}
                      {i < card.sources.length - 1 ? "; " : ""}
                    </span>
                  ))}
                </p>
              ) : null}
            </aside>
          ) : null}
        </div>
      </section>
      <section className="mist sec" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="head rv">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick">{c.guide.kick}</span>
              <h2 style={{ fontSize: "clamp(30px,7vw,44px)" }}>{g.related}</h2>
            </div>
            <p>
              <Link href="/homestay-teluk-batik">Homestay Teluk Batik</Link> ·{" "}
              <Link href="/homestay-lekir-tanjung-kepah">Homestay Lekir Tanjung Kepah</Link>
            </p>
          </div>
          <div className="ggrid">
            {related.map((r, i) => (
              <GuideCard key={r.slug} card={r} index={i} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
