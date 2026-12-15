"use client";

import { buildWhatsappEnquiryUrl } from "@/lib/utils/whatsapp";
import Crumbs from "./Crumbs";
import { WhatsAppIcon } from "./Icon";
import { FaqList } from "./KnowFaq";
import { useCopy } from "./useCopy";

export default function FaqPageBody() {
  const { c } = useCopy();
  return (
    <>
      <section className="ptop">
        <div className="wrap">
          <Crumbs
            items={[
              { name: { en: "Home", bm: "Utama" }, href: "/" },
              { name: { en: "Questions", bm: "Soalan lazim" }, href: "/faq" },
            ]}
          />
          <h1>{c.faqPage.title}</h1>
          <p className="lead">{c.faqPage.intro}</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 8 }}>
        <div className="wrap pagefaq">
          <FaqList />
          <p style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
            <span>{c.faqPage.ask}</span>
            <a className="btn b-sea" href={buildWhatsappEnquiryUrl()} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
