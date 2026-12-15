import JsonLd from "@/components/seo/JsonLd";
import {
  SEO_CONFIG,
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Infinitech Training Institute",
  description:
    "How Infinitech Training Institute collects, uses, and stores your name, email, and phone number when you enquire about a course.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const url = canonicalUrl("/privacy");
  return (
    <main className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Privacy Policy",
          url,
          dateModified: SEO_CONFIG.lastUpdated,
          publisher: { "@id": `${SEO_CONFIG.siteUrl}/#organization` },
        }}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <article className="page-gutter mx-auto max-w-3xl py-12 text-[#3A4350]">
        <h1 className="poppinsFont text-3xl font-semibold text-[#1C2430] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#5E6772]">
          Last updated <time dateTime={SEO_CONFIG.lastUpdated}>{SEO_CONFIG.lastUpdated}</time>
        </p>
        <div className="mt-8 space-y-6 leading-7">
          <p>
            {SEO_CONFIG.legalName} (“Infinitech”, “we”) explains here what we
            do with the personal information you send us from this website.
            The site is published at {SEO_CONFIG.siteUrl}.
          </p>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Information we collect
            </h2>
            <p className="mt-3">
              Enquiry forms on the contact page and on each course page ask for
              your name, email address, phone number, the course or batch you
              are interested in, and an optional message. If a reCAPTCHA
              challenge is shown, Google receives the check needed to tell
              people from bots. We do not ask for payment card details on
              this website.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Why we use it
            </h2>
            <p className="mt-3">
              We use these details to reply to your enquiry, book a demo or
              counselling call, share the course fee and batch schedule, and
              keep a record of that conversation. We do not sell your name,
              email, or phone number.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              How long we keep it
            </h2>
            <p className="mt-3">
              Enquiry records are kept while we are in contact about admissions
              and for as long as we need them for training, placement, and
              accounting after you enrol. You can ask us to delete an enquiry
              that did not become an enrolment.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Who we share it with
            </h2>
            <p className="mt-3">
              Staff and trainers who handle admissions can see your enquiry.
              Hosting and email providers process it only so the form can be
              delivered. We do not pass your number to hiring partners unless
              you later join placement support and agree to be introduced.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Your choices
            </h2>
            <p className="mt-3">
              Email {SEO_CONFIG.contact.email} or call {SEO_CONFIG.contact.phoneDisplay}{" "}
              to review or correct what we hold, or to ask us to delete an
              unused enquiry. You can also read the{" "}
              <a href="/terms/" className="text-[#F2184F] underline">
                Terms of Use
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
