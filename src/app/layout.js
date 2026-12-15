import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";
import "./site.css";
import { buildCanonicalUrl } from "@/lib/utils/format";
import { getDefaultOpenGraph, OG_IMAGE_PATH } from "@/lib/seo/schema";
import { LanguageProvider } from "@/lib/i18n/language";

// Approved fonts: Newsreader for headings, Manrope for text.
const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const headingFont = Newsreader({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.telukbatik.my"),
  title: {
    default: "Homestay Teluk Batik & Homestay Lekir Tanjung Kepah | Stay Near Teluk Batik, Lumut",
    template: "%s | Homestay Teluk Batik",
  },
  description:
    "Dua homestay keluarga dekat Pantai Teluk Batik, Lumut: Homestay Teluk Batik dan Homestay Lekir Tanjung Kepah. Semak tarikh dan tempah melalui WhatsApp.",
  applicationName: "Homestay Teluk Batik",
  openGraph: {
    siteName: "Homestay Teluk Batik",
    type: "website",
    locale: "ms_MY",
    alternateLocale: ["en_MY"],
    images: getDefaultOpenGraph(),
  },
  twitter: {
    card: "summary_large_image",
    images: [buildCanonicalUrl(OG_IMAGE_PATH)],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport = {
  themeColor: "#1F5E8E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
