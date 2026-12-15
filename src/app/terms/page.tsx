import JsonLd from "@/components/seo/JsonLd";
import {
  SEO_CONFIG,
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Use | Infinitech Training Institute",
  description:
    "Terms for using the Infinitech website, enquiring about courses, fees, internships, and placement support.",
  path: "/terms",
});

export default function TermsPage() {
  const url = canonicalUrl("/terms");
  return (
    <main className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Terms of Use",
          url,
          dateModified: SEO_CONFIG.lastUpdated,
          publisher: { "@id": `${SEO_CONFIG.siteUrl}/#organization` },
        }}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ])}
      />
      <article className="page-gutter mx-auto max-w-3xl py-12 text-[#3A4350]">
        <h1 className="poppinsFont text-3xl font-semibold text-[#1C2430] sm:text-4xl">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-[#5E6772]">
          Last updated <time dateTime={SEO_CONFIG.lastUpdated}>{SEO_CONFIG.lastUpdated}</time>
        </p>
        <div className="mt-8 space-y-6 leading-7">
          <p>
            These terms cover your use of the {SEO_CONFIG.legalName} website at{" "}
            {SEO_CONFIG.siteUrl} and the enquiries you send through it. Enrolment
            in a course is confirmed only after counselling, not by submitting
            a form.
          </p>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Course information and fees
            </h2>
            <p className="mt-3">
              Batch dates, durations, and seat notes on the site describe the
              current intake. The course fee is not charged on the website. A
              counsellor confirms the fee, what it includes, and any EMI or
              installment plan before you pay. A published start date can move
              if a batch does not fill.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Internship and placement
            </h2>
            <p className="mt-3">
              Programmes include a structured internship and placement support
              such as resume review, mock interviews, and introductions to
              hiring partners. That support is not a guaranteed job offer.
              Internship and referral eligibility depend on attendance and
              completing the projects for your track. Figures such as 500+
              students placed and 500+ hiring partners describe Infinitech’s
              record. They are not a promise about your own offer.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Using the site
            </h2>
            <p className="mt-3">
              Do not submit someone else’s phone number or email, or use the
              forms to send unrelated advertising. Course outlines and articles
              are for your own learning. Do not copy them onto another site as
              if they were yours.
            </p>
          </section>
          <section>
            <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
              Contact
            </h2>
            <p className="mt-3">
              Questions about these terms: {SEO_CONFIG.contact.email} or{" "}
              {SEO_CONFIG.contact.phoneDisplay}. Campus: {SEO_CONFIG.contact.streetAddress},{" "}
              {SEO_CONFIG.contact.addressLocality} {SEO_CONFIG.contact.postalCode}. See
              also the{" "}
              <a href="/privacy/" className="text-[#F2184F] underline">
                Privacy Policy
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
