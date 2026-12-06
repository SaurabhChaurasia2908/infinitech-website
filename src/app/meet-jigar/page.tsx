import MeetJigarExperience from "@/components/meet-jigar/MeetJigarExperience";
import MeetJigarHero from "@/components/meet-jigar/MeetJigarHero";
import MeetJigarVision from "@/components/meet-jigar/MeetJigarVision";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `Meet Jigar Pandya | ${SITE_NAME}`,
  description:
    "Meet Jigar Pandya — Founder & Lead Mentor at Infinitech. 18+ years of industry experience mentoring 7,000+ students in Full Stack & AI.",
  keywords:
    "Jigar Pandya, Infinitech founder, IT trainer Mumbai, Full Stack mentor",
  robots: "index, follow",
  openGraph: {
    title: `Meet Jigar Pandya | ${SITE_NAME}`,
    description:
      "Founder & Lead Mentor at Infinitech — 18+ years training Web & Software developers.",
    type: "website",
    url: `${SITE_URL}/meet-jigar`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Meet Jigar Pandya | ${SITE_NAME}`,
    description:
      "Founder & Lead Mentor at Infinitech — 18+ years training Web & Software developers.",
  },
};

export default function MeetJigarPage() {
  return (
    <main className="bg-white">
      <MeetJigarHero />
      <MeetJigarExperience />
      <MeetJigarVision />
    </main>
  );
}
