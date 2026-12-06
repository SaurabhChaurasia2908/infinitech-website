"use client";

import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

function TickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="faq-tick"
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

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.14 6.44 2.14 11.9c0 1.74.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.02ZM12.04 20.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74 1.49.64 1.94.7 2.63.59.4-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"
        fill="#25D366"
      />
    </svg>
  );
}

const FAQ_ITEMS = [
  {
    question: "Does Infinitech guarantee an internship for all students?",
    answer:
      "Yes. Every student enrolled in any of our programmes receives a structured internship as part of their training. It is not optional, it is built in.",
  },
  {
    question: "What courses does Infinitech offer?",
    answer:
      "We offer industry-focused programmes including Full Stack Development, Python Development, Java Development, Data Analytics, and UI/UX Design.",
  },
  {
    question: "How long are the courses?",
    answer:
      "Most programmes run between 3 to 6 months depending on the track, with weekday and weekend batch options available.",
  },
  {
    question: "Is the training available online?",
    answer:
      "Yes. Infinitech offers both classroom and online live batches so you can learn in the format that fits your schedule.",
  },
  {
    question: "Do I need prior coding experience to join?",
    answer:
      "No. Our programmes are designed for beginners as well as career switchers, starting from fundamentals and progressing to real projects.",
  },
  {
    question: "Which companies hire from Infinitech?",
    answer:
      "Our students have been placed with hiring partners across product and service companies, including major IT firms and growing startups.",
  },
  {
    question: "Are EMI or installment payment options available?",
    answer:
      "Yes. Flexible EMI and installment plans are available so you can start learning without delaying your career goals.",
  },
];

const MENTOR_POINTS = [
  "Free, No-Commitment Session",
  "One-on-One With a Real Trainer",
  "Response Within 24 Hours",
];

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section page-gutter">
      <div className="faq-layout">
        <div className="faq-aside">
          <div className="faq-heading">
            <h2 className="faq-title">
              Frequently Asked
              <br />
              <span className="hire-title-accent">Questions</span>
            </h2>
            <p className="faq-subtitle">
              Perfect for anyone looking to build a career in IT
            </p>
          </div>

          <div className="faq-cta-card">
            <img
              src="/images/HomePage/questionMark.svg"
              alt=""
              width={56}
              height={56}
              className="faq-cta-badge"
              loading="lazy"
              decoding="async"
            />
            <h3 className="faq-cta-title">Not Sure Where to Start?</h3>
            <p className="faq-cta-body">
              Our career mentors will spend 30 minutes with you, completely
              free. No sales pitch, no pressure.
            </p>
            <ul className="faq-cta-list">
              {MENTOR_POINTS.map((item) => (
                <li key={item} className="faq-cta-item">
                  <TickIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="faq-cta-actions">
              <a href="#demo" className="demo-btn inline-flex">
                Book Free Demo Class
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="faq-whatsapp-btn"
              >
                <WhatsAppIcon />
                WhatsApp Us Now
              </a>
            </div>
          </div>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`faq-item${isOpen ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="faq-question-text">
                    {index + 1}. {item.question}
                  </span>
                  {isOpen ? (
                    <Minus className="faq-question-icon" strokeWidth={2} />
                  ) : (
                    <Plus className="faq-question-icon" strokeWidth={2} />
                  )}
                </button>
                {isOpen ? <p className="faq-answer">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
