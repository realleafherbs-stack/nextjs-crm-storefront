import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import Script from "next/script";
import { getBodyClassScript } from "../lib/bodyClass";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import CampaignCapture from "./components/CampaignCapture";
import IconSprite from "./components/IconSprite";
import Cart from "./components/Cart";
import CartToast from "./components/CartToast";
import AccessibilityWidget from "./components/AccessibilityWidget";
import CookieConsent from "./components/CookieConsent";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollReveal from "./components/ScrollReveal";
import BodyClassSync from "./components/BodyClassSync";
import MobileScrollBoundary from "./components/MobileScrollBoundary";
import { getSiteSeo } from "../lib/seo";
import { buildSiteStructuredData, getCanonicalSiteUrl } from "../lib/seo-metadata";

const defaultTitle = "HTC ישראל | מכונות תספורת וגילוח";
const defaultDescription = "HTC ישראל — מכונות תספורת, טרימרים ומכונות גילוח עם אחריות ושירות בישראל.";

// CRM-editable (Settings → SEO → Site-wide) when set, otherwise the
// hardcoded defaults above so the site never ships blank meta tags.
export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSiteSeo();
  const title = seo.metaTitle || defaultTitle;
  const description = seo.metaDescription || defaultDescription;

  return {
    metadataBase: new URL(getCanonicalSiteUrl()),
    title,
    description,
    alternates: { canonical: "/" },
    manifest: "/site.webmanifest",
    icons: {
      icon: "/assets/brand/htc-logo-black.png",
    },
    openGraph: {
      type: "website",
      locale: "he_IL",
      siteName: "HTC ישראל",
      title,
      description,
      url: "/",
      ...(seo.ogImage ? { images: [{ url: seo.ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(seo.ogImage ? { images: [seo.ogImage] } : {}),
    },
    robots: { index: true, follow: true },
    other: {
      "facebook-domain-verification": "lp9xly4y7wf0pkh0hix9mr45n2fowz",
    },
  };
}

export const revalidate = 60;

const heebo = Heebo({ subsets: ["hebrew", "latin"], weight: ["300", "400", "500", "600", "700", "800", "900"], display: "swap", variable: "--font-heebo", preload: false });

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11110f",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const siteStructuredData = buildSiteStructuredData(getCanonicalSiteUrl());

  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c") }}
        />
      </head>
      <Script id="consent-default" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'denied',
            functionality_storage: 'denied',
            personalization_storage: 'denied',
            security_storage: 'granted',
            wait_for_update: 500
          });
        `}
      </Script>
      {gtmId && <Script id="_next-gtm-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});` }} />}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: getBodyClassScript() }} />
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <a className="skip-link" href="#main">דלגו לתוכן</a>
        <CartProvider>
          {children}
          <Cart />
          <CartToast />
        </CartProvider>
        <CampaignCapture />
        <AccessibilityWidget />
        <CookieConsent />
        <WhatsAppButton />
        <IconSprite />
        <ScrollReveal />
        <BodyClassSync />
        <MobileScrollBoundary />
      </body>
    </html>
  );
}
