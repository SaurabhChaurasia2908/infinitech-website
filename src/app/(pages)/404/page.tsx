import type { Metadata } from "next";
import NotFound from "@/app/not-found";

export const metadata: Metadata = {
  title: "Page Not Found | Infinitech",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function Custom404Page() {
  return <NotFound />;
}
