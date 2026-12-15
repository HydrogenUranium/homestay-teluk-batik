"use client";

import Link from "next/link";
import { SITE_FAQ } from "@/lib/site/faq";
import { useCopy } from "./useCopy";

export function FaqList({ items = SITE_FAQ, firstOpen = true }) {
  const { language } = useCopy();
  return (
    <div className="rv">
      {items.map((item, i) => (
        <details key={item.id} open={firstOpen && i === 0}>
          <summary>
            {item.q[language] || item.q.en}
            <i />
          </summary>
          <p>{item.a[language] || item.a.en}</p>
        </details>
      ))}
    </div>
  );
}

export default function KnowFaq() {
  const { c } = useCopy();
  return (
    <section className="sec" style={{ paddingTop: 48 }}>
      <div className="wrap split">
        <div id="know">
          <div className="head rv" style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick">{c.know.kick}</span>
              <h2 style={{ fontSize: "clamp(34px,8vw,50px)" }}>{c.know.title}</h2>
            </div>
          </div>
          <dl className="kv rv" style={{ margin: 0 }}>
            {c.know.rows.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id="faq" style={{ marginTop: 56 }}>
          <div className="head rv" style={{ marginBottom: 6 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick">{c.faq.kick}</span>
              <h2 style={{ fontSize: "clamp(34px,8vw,50px)" }}>{c.faq.title}</h2>
            </div>
          </div>
          <FaqList items={SITE_FAQ.slice(0, 5)} />
          <p style={{ marginTop: 16 }}>
            <Link href="/faq">{c.faq.all} →</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
