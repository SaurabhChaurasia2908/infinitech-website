import type { Metadata, Viewport } from "next";
import React from "react";
import { Inter, Lato, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.scss";
import GoogleTagManagerBody from "./GoogleTagManagerBody";
import ClientShell from "@/components/layout/ClientShell";
import JsonLd from "@/components/seo/JsonLd";
import {
  SEO_CONFIG,
  absoluteAssetUrl,
  buildOrganizationSchema,
  buildWebSiteSchema,
  canonicalUrl,
} from "@/lib/seo";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "600", "700"],
  // Body font is critical; display fonts swap in without blocking LCP.
  preload: false,
  fallback: ["system-ui", "arial"],
});

const lato = Lato({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lato",
  weight: ["400", "700"],
  preload: false,
  fallback: ["system-ui", "arial"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "700"],
  preload: true,
  fallback: ["system-ui", "arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: {
    default: "Infinitech | Career-Focused IT Training Institute Mumbai",
    template: `%s`,
  },
  description: SEO_CONFIG.description,
  applicationName: SEO_CONFIG.legalName,
  authors: [{ name: SEO_CONFIG.founder.name, url: canonicalUrl("/meet-jigar") }],
  creator: SEO_CONFIG.legalName,
  publisher: SEO_CONFIG.legalName,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/images/HomePage/infinitechLogo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: SEO_CONFIG.locale,
    url: canonicalUrl("/"),
    siteName: SEO_CONFIG.legalName,
    title: "Infinitech | Career-Focused IT Training Institute Mumbai",
    description: SEO_CONFIG.description,
    images: [
      {
        url: absoluteAssetUrl(SEO_CONFIG.defaultOgImage),
        width: SEO_CONFIG.defaultOgImageWidth,
        height: SEO_CONFIG.defaultOgImageHeight,
        alt: `${SEO_CONFIG.legalName} — Career-Focused IT Training Institute`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Infinitech | Career-Focused IT Training Institute Mumbai",
    description: SEO_CONFIG.description,
    images: [absoluteAssetUrl(SEO_CONFIG.defaultOgImage)],
    ...(SEO_CONFIG.twitterHandle
      ? {
          site: SEO_CONFIG.twitterHandle,
          creator: SEO_CONFIG.twitterHandle,
        }
      : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5A018",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${lato.variable}`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        {gtmId ? (
          <Script
            id="gtm"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        ) : null}
      </head>
      <body
        className={`${inter.className} ${inter.variable} ${poppins.variable} ${lato.variable}`}
        suppressHydrationWarning
      >
        <GoogleTagManagerBody />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
