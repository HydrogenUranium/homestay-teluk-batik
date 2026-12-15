"use client";

import Image from "next/image";
import Link from "next/link";
import { pick } from "@/lib/site/guides";
import { PickHouse } from "./Booking";
import { Icon } from "./Icon";
import { useCopy } from "./useCopy";

const AMENITY_ICONS = { snow: "snow", pan: "pan", tv: "tv", car: "car", fire: "fire" };

function houseFacts(home, c) {
  const tb = home.slug === "teluk-batik";
  return {
    beds: tb ? 3 : 2,
    baths: tb ? 2 : 1,
    text: tb ? c.houses.tbText : c.houses.lkText,
    amenities: [
      ["snow", c.inc.items[1]],
      ["pan", c.inc.items[2]],
      ["tv", c.inc.items[3]],
      ["car", c.inc.items[4]],
      ...(tb ? [] : [["fire", c.inc.items[5]]]),
    ],
  };
}

export function HouseCard({ home, index = 0, photos = 5 }) {
  const { c } = useCopy();
  const f = houseFacts(home, c);
  const images = home.images.slice(0, photos);
  return (
    <article className="card house rv" style={{ "--i": index }}>
      <div className="gal">
        <div className="track" tabIndex={0} aria-label={`${c.houses.photos} ${home.name}`}>
          {images.map((img, i) => (
            <Image
              key={img.id || img.src}
              src={img.src}
              alt={img.alt}
              width={1200}
              height={900}
              sizes="(min-width: 960px) 580px, 100vw"
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>
        <span className="price">
          <b>RM{home.pricePerNight}</b> {c.houses.night}
        </span>
        <div className="dots">
          {images.map((img, i) => (
            <i key={img.id || img.src} className={i === 0 ? "on" : ""} />
          ))}
        </div>
      </div>
      <div className="hb">
        <h3>{home.name}</h3>
        <div className="spec">
          <span>
            <Icon name="bed" /> {f.beds} {c.houses.bedrooms}
          </span>
          <span>
            <Icon name="bath" /> {f.baths} {f.baths > 1 ? c.houses.bathrooms : c.houses.bathroom}
          </span>
        </div>
        <p>{f.text}</p>
        <div className="am">
          {f.amenities.map(([icon, label]) => (
            <span key={label}>
              <Icon name={AMENITY_ICONS[icon]} />
              {label}
            </span>
          ))}
        </div>
        <div className="acts">
          <Link className="btn b-line" href={home.detailPath}>
            {c.houses.see}
          </Link>
          <PickHouse className="btn b-sea" house={home.slug}>
            {c.houses.dates}
          </PickHouse>
        </div>
      </div>
    </article>
  );
}

export default function Houses({ homes }) {
  const { c } = useCopy();
  return (
    <>
      <section className="sec" id="houses">
        <div className="wrap">
          <div className="head rv">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick">{c.houses.kick}</span>
              <h2>{c.houses.title}</h2>
            </div>
            <p>{c.houses.intro}</p>
          </div>
          <div className="houses">
            {homes.map((home, i) => (
              <HouseCard key={home.slug} home={home} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 72 }}>
        <div className="head rv" style={{ marginBottom: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="kick">{c.inc.kick}</span>
            <h2 style={{ fontSize: "clamp(30px,7vw,44px)" }}>{c.inc.title}</h2>
          </div>
        </div>
        <div className="inc">
          {["home", "snow", "pan", "tv", "car", "fire"].map((icon, i) => (
            <div key={icon} className="rv" style={{ "--i": i }}>
              <Icon name={icon} />
              {c.inc.items[i]}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export { pick };
