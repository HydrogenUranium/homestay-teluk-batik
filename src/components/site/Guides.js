"use client";

import Image from "next/image";
import Link from "next/link";
import { GUIDE_CARDS, pick } from "@/lib/site/guides";
import { Icon } from "./Icon";
import { useCopy } from "./useCopy";

const LINES =
  "url(\"data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27160%27%20height=%2728%27%20viewBox=%270%200%20160%2028%27%3E%3Cpath%20d=%27M0%2014%20Q40%206%2080%2014%20T160%2014%27%20fill=%27none%27%20stroke=%27%2312283F%27%20stroke-opacity=%270.1%27%20stroke-width=%271%27/%3E%3C/svg%3E\") 0 0/160px 28px,#EADFCF";

export function GuideCard({ card, index = 0, headingLevel = "b" }) {
  const { c, language } = useCopy();
  const Name = headingLevel;
  const photo = card.photo;
  return (
    <Link className="g rv" style={{ "--i": Math.min(index, 3) }} href={`/nearby-attractions/${card.slug}`}>
      {photo ? (
        <div className="gp gimg">
          <Image src={photo.src} alt={photo.alt} width={960} height={640} sizes="(min-width: 960px) 380px, 82vw" />
          <div className="t">
            <span className="tag">{pick(card.tag, language)}</span>
          </div>
          <div className="fx">
            <strong>{pick(card.fact, language)}</strong>
            <small>{pick(card.factNote, language)}</small>
          </div>
        </div>
      ) : (
        <div className="gp" style={{ background: LINES, color: "#12283F" }}>
          <div className="t">
            <span className="tag" style={{ color: "#B8694A" }}>
              {pick(card.tag, language)}
            </span>
          </div>
          <div className="fx">
            <strong>{pick(card.fact, language)}</strong>
            <small>{pick(card.factNote, language)}</small>
          </div>
        </div>
      )}
      <div className="gb">
        <Name>{pick(card.name, language)}</Name>
        <p>{pick(card.blurb, language)}</p>
        <span className="more">{c.guide.read} →</span>
        {photo ? (
          <span className="crb">
            {c.guide.photo}: {pick(photo.credit, language)}
          </span>
        ) : null}
      </div>
    </Link>
  );
}

export default function Guides() {
  const { c } = useCopy();
  return (
    <section className="mist sec" id="guide" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="head rv">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="kick">{c.guide.kick}</span>
            <h2>{c.guide.title}</h2>
          </div>
          <p>
            {c.guide.intro} <Link href="/nearby-attractions">{c.guide.all}</Link>
          </p>
        </div>
        <div className="gtrack" id="gt" aria-roledescription="carousel" aria-label={c.guide.title}>
          {GUIDE_CARDS.map((card, i) => (
            <GuideCard key={card.slug} card={card} index={i} />
          ))}
        </div>
        <div className="cbar">
          <div className="cdots" id="gd">
            {GUIDE_CARDS.map((card, i) => (
              <i key={card.slug} className={i === 0 ? "on" : ""} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              className="cnav cplay"
              type="button"
              id="gpl"
              aria-label={c.guide.pause}
              data-pause={c.guide.pause}
              data-play={c.guide.play}
            >
              <span className="i-pause">
                <Icon name="pause" size={18} />
              </span>
              <span className="i-play">
                <Icon name="play" size={18} />
              </span>
            </button>
            <button className="cnav" type="button" id="gp" aria-label={c.guide.prev}>
              <Icon name="arrowL" />
            </button>
            <button className="cnav" type="button" id="gn" aria-label={c.guide.next}>
              <Icon name="arrowR" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
