"use client";

import React, { Suspense, useEffect } from "react";
import { Inter, Lato, Poppins } from "next/font/google";
import "./globals.scss";
import dynamic from "next/dynamic";
import Script from "next/script";
import { usePathname, useRouter } from "next/navigation";
import { ALLOWED_ROUTES, SITE_NAME, SITE_URL } from "@/components/Utils/constants";
import GoogleTagManagerBody from "./GoogleTagManagerBody";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SmoothScroll from "@/components/motion/SmoothScroll";

const Navbar = dynamic(() => import("@/components/navbar/navbar.component"), {
  suspense: true,
});
const FooterComponent = dynamic(
  () => import("@/components/footer/footer.component"),
  { suspense: true },
);

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "600", "700"],
  preload: true,
  fallback: ["system-ui", "arial"],
});

const lato = Lato({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lato",
  weight: ["400", "700"],
  preload: true,
  fallback: ["system-ui", "arial"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  preload: true,
  fallback: ["system-ui", "arial"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  useEffect(() => {
    if (!pathname) return;
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    if (!ALLOWED_ROUTES.includes(normalizedPath)) {
      router.push("/");
    }
  }, [pathname, router]);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="icon"
          href="/images/HomePage/infinitechLogo.svg"
          type="image/svg+xml"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        {gtmId ? (
          <Script
            id="gtm"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        ) : null}
        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_URL,
            }),
          }}
        />
      </head>
      <body
        className={`${inter.className} ${inter.variable} ${poppins.variable} ${lato.variable}`}
        suppressHydrationWarning
      >
        <GoogleTagManagerBody />
        <SmoothScroll />
        <ScrollReveal />
        <Suspense fallback={<div>Loading...</div>}>
          <Navbar />
          {children}
          <FooterComponent />
        </Suspense>
      </body>
    </html>
  );
}
