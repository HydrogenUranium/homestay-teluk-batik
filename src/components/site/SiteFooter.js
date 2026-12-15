"use client";

import Link from "next/link";
import { BUSINESS_NAME } from "@/lib/site/copy";
import { GUIDE_CARDS, pick } from "@/lib/site/guides";
import { HOMESTAYS } from "@/lib/data/homestays";
import { buildWhatsappEnquiryUrl } from "@/lib/utils/whatsapp";
import { Logo } from "./Icon";
import Wave from "./Wave";
import { useCopy } from "./useCopy";

const WHATSAPP_LABEL = "WhatsApp +60 19-510 0510";

export default function SiteFooter({ waveFrom = "toInk" }) {
  const { c, language } = useCopy();
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const social = [
    ["Facebook", process.env.NEXT_PUBLIC_FACEBOOK_URL],
    ["TikTok", process.env.NEXT_PUBLIC_TIKTOK_URL],
    ["X", process.env.NEXT_PUBLIC_X_URL],
  ].filter(([, url]) => url);
  const credited = GUIDE_CARDS.filter((g) => g.photo?.source);

  return (
    <>
      <Wave kind={waveFrom} />
      <footer>
        <div className="wrap">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff" }}>
              <Logo size={26} color="#E6D3B8" />
              <span style={{ font: "500 24px var(--serif)" }}>{BUSINESS_NAME}</span>
            </div>
            <p>{c.footer.about}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#8EA3B5" }}>{c.footer.talk}</span>
            <a href={buildWhatsappEnquiryUrl()} target="_blank" rel="noopener" style={{ fontWeight: 600, textDecoration: "none" }}>
              {WHATSAPP_LABEL}
            </a>
            {email ? <a href={`mailto:${email}`}>{email}</a> : null}
            {social.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener me">
                {name}
              </a>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#8EA3B5" }}>{c.footer.find}</span>
            {HOMESTAYS.map((h) => (
              <a key={h.slug} href={h.mapUrl} target="_blank" rel="noopener">
                {h.name}, Google Maps
              </a>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#8EA3B5" }}>{c.footer.pages}</span>
            {HOMESTAYS.map((h) => (
              <Link key={h.slug} href={h.detailPath}>
                {h.name}
              </Link>
            ))}
            <Link href="/nearby-attractions">{c.nav.guide}</Link>
            <Link href="/faq">{c.nav.faq}</Link>
          </div>
          <p className="note">
            {c.footer.credits}:{" "}
            {credited.map((g, i) => (
              <span key={g.slug}>
                <a href={g.photo.source} target="_blank" rel="noopener">
                  {pick(g.name, language)}
                </a>{" "}
                by {g.photo.credit}
                {i < credited.length - 1 ? "; " : ". "}
              </span>
            ))}
            {c.footer.owner}
          </p>
          <p className="note">
            © {BUSINESS_NAME}. <a href="/admin/login">{c.footer.admin}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
