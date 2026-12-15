import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import BottomBar from "./BottomBar";
import SiteEffects from "./SiteEffects";

// Shell for every public page: header, main, footer with wave, bottom bar.
export default function SitePage({ overHero = false, footerWave = "toInk", datesHref = "/#plan", from = 200, children }) {
  return (
    <div className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader overHero={overHero} />
      <main id="main">{children}</main>
      <SiteFooter waveFrom={footerWave} />
      <BottomBar datesHref={datesHref} from={from} />
      <SiteEffects />
    </div>
  );
}
