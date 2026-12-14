"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SmoothScroll from "@/components/motion/SmoothScroll";

const Navbar = dynamic(() => import("@/components/navbar/navbar.component"), {
  suspense: true,
});

const FooterComponent = dynamic(
  () => import("@/components/footer/footer.component"),
  { suspense: true },
);

export default function ClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SmoothScroll />
      <ScrollReveal />
      <Suspense fallback={<div>Loading...</div>}>
        <Navbar />
        {children}
        <FooterComponent />
        <WhatsAppFloat />
      </Suspense>
    </>
  );
}
