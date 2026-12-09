"use client";

import React, { Suspense, useEffect } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { ALLOWED_ROUTES } from "@/components/Utils/constants";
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
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    if (!ALLOWED_ROUTES.includes(normalizedPath)) {
      router.push("/");
    }
  }, [pathname, router]);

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
