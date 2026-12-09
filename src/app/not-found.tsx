import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Infinitech",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0f1115] px-6 text-center text-white">
      <p className="text-sm uppercase tracking-[0.2em] text-white/50">404</p>
      <h1 className="poppinsFont mt-4 text-4xl font-semibold">Page not found</h1>
      <Link href="/" className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
        Back home
      </Link>
    </main>
  );
}
