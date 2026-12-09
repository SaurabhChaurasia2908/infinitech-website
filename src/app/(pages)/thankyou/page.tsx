import Link from "next/link";

export const metadata = {
  title: "Thank you | Infinitech",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0f1115] px-6 text-center text-white">
      <p className="text-sm uppercase tracking-[0.2em] text-white/50">Message sent</p>
      <h1 className="poppinsFont mt-4 text-4xl font-semibold">Thank you</h1>
      <p className="mt-4 max-w-md text-white/70">
        We received your details and will get back to you shortly.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
        Back home
      </Link>
    </main>
  );
}
