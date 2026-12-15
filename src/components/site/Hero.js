"use client";

import Image from "next/image";
import { BookingCard } from "./Booking";
import { Icon } from "./Icon";
import { useCopy } from "./useCopy";
import Wave from "./Wave";

export default function Hero({ image }) {
  const { c } = useCopy();
  const h = c.hero;
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-media">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "50% 58%" }}
          />
        </div>
        <div className="hero-txt">
          <div className="wrap">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="chip lo">
                <Icon name="pin" /> {h.chip}
              </span>
              <h1 className="lo" style={{ animationDelay: ".12s" }}>
                {h.t1}
                <em>{h.em}</em>
                {h.t2}
              </h1>
              <p className="sub lo" style={{ animationDelay: ".24s" }}>
                {h.sub}
              </p>
              <div className="facts lo" style={{ animationDelay: ".34s" }}>
                <span>
                  <Icon name="home" /> {h.houses}
                </span>
                <span>
                  <Icon name="car" /> {h.parking}
                </span>
                <span>
                  {h.from} <b>&nbsp;RM200&nbsp;</b> {h.night}
                </span>
              </div>
              <div className="ctas lo" style={{ animationDelay: ".44s" }}>
                <a className="btn b-light" href="#plan">
                  {h.dates}
                </a>
                <a className="btn b-ghost" href="#houses">
                  {h.see}
                </a>
              </div>
            </div>
            <div className="bkd card lo" style={{ animationDelay: ".5s" }} id="plan-d">
              <BookingCard variant="desktop" />
            </div>
          </div>
        </div>
      </section>
      <Wave kind="hero" />
      <section className="book wrap" id="plan">
        <div className="card rv">
          <BookingCard variant="mobile" />
        </div>
      </section>
    </>
  );
}
