"use client";

import { buildWhatsappEnquiryUrl } from "@/lib/utils/whatsapp";
import { WhatsAppIcon } from "./Icon";
import { useCopy } from "./useCopy";

export default function BottomBar({ datesHref = "/#plan", from = 200 }) {
  const { c } = useCopy();
  return (
    <div className="bar" id="bar">
      <div className="p">
        {c.bar.from}
        <b>
          RM{from} <span style={{ fontSize: 12, fontWeight: 400, color: "var(--muted)" }}>{c.bar.night}</span>
        </b>
      </div>
      <a className="btn b-line" href={datesHref} style={{ padding: "0 14px" }}>
        {c.bar.dates}
      </a>
      <a className="btn b-sea pulse" href={buildWhatsappEnquiryUrl()} target="_blank" rel="noopener">
        <WhatsAppIcon /> {c.bar.wa}
      </a>
    </div>
  );
}
