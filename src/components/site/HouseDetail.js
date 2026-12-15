"use client";

import Image from "next/image";
import Link from "next/link";
import AvailabilityCalendar from "@/components/home/AvailabilityCalendar";
import { pick } from "@/lib/site/guides";
import { BookingCard } from "./Booking";
import Crumbs from "./Crumbs";
import { Icon } from "./Icon";
import { useCopy } from "./useCopy";

export default function HouseDetail({ home, other, heading, lead }) {
  const { c, language } = useCopy();
  const h = c.housePage;
  return (
    <>
      <section className="ptop">
        <div className="wrap">
          <Crumbs items={[{ name: { en: "Home", bm: "Utama" }, href: "/" }, { name: home.name, href: home.detailPath }]} />
          <h1>{pick(heading, language)}</h1>
          <p className="lead">{pick(lead, language)}</p>
          <div className="facts" style={{ marginTop: 18, color: "var(--ink)" }}>
            <span>
              <Icon name="pin" /> {pick(home.nearbyLabel, language)}
            </span>
            <span>
              <b>RM{home.pricePerNight}</b>&nbsp;{c.houses.night}
            </span>
          </div>
        </div>
      </section>

      <section className="wrap" aria-label={h.gallery}>
        <div className="pgal" tabIndex={0}>
          {home.images.map((img, i) => (
            <Image
              key={img.id || img.src}
              src={img.src}
              alt={img.alt}
              width={1200}
              height={900}
              sizes="(min-width: 960px) 560px, 86vw"
              priority={i === 0}
            />
          ))}
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 36 }}>
        <div className="wrap cols">
          <div style={{ display: "grid", gap: 20 }}>
            <div className="panel rv">
              <h2>{h.about}</h2>
              <p>{pick(home.shortDescription, language)}</p>
              <p style={{ marginTop: 10, color: "var(--muted)" }}>{pick(home.locationText, language)}</p>
              <a className="btn b-line mapbtn" href={home.mapUrl} target="_blank" rel="noopener">
                <Icon name="pin" /> {h.map}
              </a>
            </div>
            <div className="panel rv">
              <h2>{h.amenities}</h2>
              <ul className="plist">
                {pick(home.amenities, language).map((item) => (
                  <li key={item}>
                    <Icon name="home" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rv cal-wrap" id="availability">
              <h2 style={{ fontSize: "clamp(26px,6vw,34px)", marginBottom: 6 }}>{h.calendar}</h2>
              <p className="small" style={{ marginBottom: 12 }}>
                {h.calendarNote}
              </p>
              <AvailabilityCalendar blockedDates={home.blockedDates} homestayName={home.name} />
            </div>
          </div>
          <div className="card rv" id="plan" style={{ position: "sticky", top: 84 }}>
            <BookingCard showHouses={false} />
          </div>
        </div>
      </section>

      {other ? (
        <section className="wrap" style={{ paddingBottom: 72 }}>
          <div className="head rv" style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick">{h.other}</span>
              <h2 style={{ fontSize: "clamp(30px,7vw,44px)" }}>{other.name}</h2>
            </div>
            <p>
              <Link href={other.detailPath}>{c.houses.see} →</Link> · <Link href="/nearby-attractions">{c.nav.guide} →</Link>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
