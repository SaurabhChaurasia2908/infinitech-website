import { ArrowRight } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";

function TickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="support-tick"
    >
      <path
        d="M17 3.33782C15.5291 2.48697 13.8214 2 12 2C6.4771 2 1.99995 6.47715 1.99995 12C1.99995 17.5228 6.4771 22 12 22C17.5228 22 22 17.5228 22 12C22 11.3151 21.9311 10.6462 21.8 10"
        stroke="#F2184F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7.99995 12.5C7.99995 12.5 9.49995 12.5 11.5 16C11.5 16 17.0588 6.83333 22 5"
        stroke="#F2184F"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const INTERNSHIP_POINTS = [
  "Real Project Experience.",
  "Code Reviews by Industry Experts.",
  "GitHub Portfolio Building.",
  "Industry Workflows & Best Practices.",
  "Strong Resume & Interview Prep.",
];

const PLACEMENT_POINTS = [
  "Resume and LinkedIn Profile Optimisation.",
  "Mock Technical Interviews Tailored to Your Course.",
  "HR Interview Preparation and Communication Coaching.",
  "Direct Company Referrals to 500+ Hiring Partners.",
  "Job Alerts and Access to Exclusive Hiring Drives.",
];

export default function InternshipCareer() {
  return (
    <>
      <section className="support-section support-section-internship page-gutter">
        <div className="support-layout support-layout-internship">
          <div className="support-copy support-copy-internship">
            <h2 className="support-title support-title-internship">
              <span className="support-title-internship-line">
                Guaranteed Internship Programme -{" "}
                <span className="hire-title-accent">Built</span>
              </span>
              <br />
              <span className="hire-title-accent">Into Every Course</span>
            </h2>
            <p className="support-body support-body-internship">
              At Infinitech, an internship is not a bonus, it is built into
              every programme. You do not just learn how to code. You learn how
              to work. Every enrolled student receives a structured internship
              opportunity, giving them the industry exposure that most
              institutes simply cannot offer.
            </p>
            <h3 className="support-list-title support-list-title-internship">
              What Students Gain From the Internship?
            </h3>
            <ul className="support-list support-list-internship">
              {INTERNSHIP_POINTS.map((item) => (
                <li key={item} className="support-item">
                  <TickIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="/contact/" className="demo-btn mt-8 inline-flex">
              Apply for the Internship Track
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="support-image support-image-internship">
            <SmartImage
              src="/images/HomePage/GuaranteeIntership.webp"
              alt="Mentor reviewing code with a student during internship training"
              className="support-image-internship-photo"
              sizes="(max-width: 768px) 92vw, 560px"
            />
          </div>
        </div>
      </section>

      <section className="support-section support-section-priority page-gutter">
        <div className="support-layout support-layout-priority">
          <div className="support-image support-image-priority">
            <SmartImage
              src="/images/HomePage/priority.webp"
              alt="Infinitech graduate holding a completion certificate"
              className="support-image-priority-photo"
              sizes="(max-width: 768px) 92vw, 560px"
            />
          </div>
          <div className="support-copy support-copy-priority">
            <h2 className="support-title support-title-priority">
              Your Career is{" "}
              <span className="support-title-priority-accent">
                Our Priority
              </span>
            </h2>
            <p className="support-body support-body-priority">
              Our dedicated placement team does not disappear after your course
              ends. We work closely with every student through each stage of the
              hiring process, from the first resume draft to the final offer
              letter.
            </p>
            <h3 className="support-list-title support-list-title-priority">
              What Our Placement Support Includes?
            </h3>
            <ul className="support-list support-list-priority">
              {PLACEMENT_POINTS.map((item) => (
                <li key={item} className="support-item support-item-priority">
                  <TickIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="/placement/"
              className="demo-btn support-priority-btn inline-flex"
            >
              See Placement Records
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
