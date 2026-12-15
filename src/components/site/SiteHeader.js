"use client";

import Link from "next/link";
import { BUSINESS_NAME } from "@/lib/site/copy";
import { Icon, Logo } from "./Icon";
import { useCopy } from "./useCopy";

// overHero: transparent over the home page photo, turning solid on scroll.
// Other pages start solid.
export default function SiteHeader({ overHero = false }) {
  const { c, language, setLanguage } = useCopy();
  const home = overHero ? "" : "/";
  const toggle = (e) => {
    e.preventDefault();
    setLanguage(language === "bm" ? "en" : "bm");
  };
  const lang = (
    <a className="lang" href="#" onClick={toggle} aria-label={c.nav.langLabel} lang={language === "bm" ? "en" : "ms"}>
      {c.nav.langOther}
    </a>
  );

  return (
    <header className={overHero ? "hdr" : "hdr solid"} data-over-hero={overHero ? "1" : undefined}>
      <div className="wrap">
        <Link className="brand" href="/">
          <Logo />
          <span>{BUSINESS_NAME}</span>
        </Link>
        <nav aria-label="Main">
          <Link href={`${home}#houses`}>{c.nav.houses}</Link>
          <Link href="/nearby-attractions">{c.nav.guide}</Link>
          <Link href="/faq">{c.nav.faq}</Link>
          {lang}
          <Link className="btn b-sea" href={overHero ? "#plan-d" : "/#plan-d"} style={{ minHeight: 44, padding: "0 20px", fontSize: 14 }}>
            {c.nav.dates}
          </Link>
        </nav>
        <div className="mob">
          {lang}
          <Link className="iconbtn" href={overHero ? "#plan" : "/#plan"} aria-label={c.nav.dates}>
            <Icon name="cal" />
          </Link>
        </div>
      </div>
    </header>
  );
}
