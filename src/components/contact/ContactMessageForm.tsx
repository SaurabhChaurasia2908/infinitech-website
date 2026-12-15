"use client";

import "react-phone-input-2/lib/style.css";
import { FormEvent, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import PhoneInput, { CountryData } from "react-phone-input-2";
import type { ReCAPTCHAProps } from "react-google-recaptcha";
import { validateEmail } from "@/app/(lib)/types";
import upcomingBatches from "@/data/upcomingBatches.json";
import { SEO_CONFIG } from "@/lib/seo";

const ReCAPTCHA = dynamic<ReCAPTCHAProps>(
  () => import("react-google-recaptcha"),
  { ssr: false },
);

const COURSES = upcomingBatches.map((batch) => batch.title);

function SubmitArrowIcon() {
  return (
    <span className="contact-form-submit-icon" aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="11.5" stroke="currentColor" />
        <path
          d="M10 8L14 12L10 16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function ContactMessageForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [serverError, setServerError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [recaptchaValue, setRecaptchaValue] = useState("");

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

  const handlePhoneChange = (value: string, country: CountryData) => {
    const sanitizedValue = value.replace(/\D/g, "");
    const countryCode = country.dialCode;
    const phoneNumber = sanitizedValue.startsWith(countryCode)
      ? sanitizedValue.substring(countryCode.length)
      : sanitizedValue;
    setPhone(`${countryCode} ${phoneNumber}`);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid =
      name.trim() !== "" &&
      validateEmail(email.trim()) &&
      course.trim() !== "" &&
      (!siteKey || !!recaptchaValue);
    if (!isValid) {
      setErrorMessage(
        siteKey && !recaptchaValue
          ? "Please complete the ReCAPTCHA."
          : "Please fill out all required fields.",
      );
      return;
    }
    if (isLoading) return;
    setErrorMessage("");

    const api = process.env.NEXT_PUBLIC_API_URL;
    const recipientEmail =
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || SEO_CONFIG.contact.email;

    try {
      setIsLoading(true);
      setServerError("");

      if (api) {
        const response = await fetch(api, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            company: course,
            phone: phone || "N/A",
            message: message || "Contact page enquiry",
            type: process.env.NEXT_PUBLIC_LEAD_TYPE || "Infinitech ContactPage",
            recaptchaToken: recaptchaValue,
            server: process.env.NEXT_PUBLIC_SERVER,
            duedlKey: process.env.NEXT_PUBLIC_LEAD_KEY || "INFINITECH",
          }),
        });

        const responseData = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(responseData.message || "Request failed");
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              _subject: `New Infinitech Enquiry: ${course} — ${name}`,
              _template: "table",
              name,
              email,
              phone: phone || "N/A",
              course,
              message: message || "Contact page enquiry",
            }),
          },
        );

        const responseData = await response.json().catch(() => ({}));
        if (!response.ok || responseData.success === "false") {
          throw new Error(responseData.message || "Failed to send email");
        }
      }

      router.push("/thankyou");
    } catch (error) {
      console.error("Error submitting form:", error);
      setServerError("An unexpected error has occurred! Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="contact-form-field">
        <span className="contact-form-label">
          Full Name <span className="contact-form-required">*</span>
        </span>
        <input
          className="contact-form-input"
          placeholder="Enter Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <label className="contact-form-field">
        <span className="contact-form-label">
          Email <span className="contact-form-required">*</span>
        </span>
        <input
          className="contact-form-input"
          placeholder="Enter Email Address"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError(
              !e.target.value || validateEmail(e.target.value)
                ? ""
                : "Invalid email format.",
            );
          }}
          required
        />
      </label>
      {emailError ? <p className="contact-form-error">{emailError}</p> : null}

      <div className="contact-form-row">
        <div className="contact-form-field">
          <span className="contact-form-label">
            Phone Number <span className="contact-form-required">*</span>
          </span>
          <PhoneInput
            country="in"
            value={phone.replace(/\s/g, "")}
            onChange={handlePhoneChange}
            inputClass="contact-phone-input"
            buttonClass="contact-phone-button"
            containerClass="contact-phone-container"
            placeholder="0000000000"
            inputProps={{ required: true }}
          />
        </div>

        <label className="contact-form-field">
          <span className="contact-form-label">
            Preferred Course <span className="contact-form-required">*</span>
          </span>
          <select
            className="contact-form-input contact-form-select"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Batch
            </option>
            {COURSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="contact-form-field">
        <span className="contact-form-label">Your Message</span>
        <textarea
          className="contact-form-input contact-form-textarea"
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </label>

      {siteKey ? (
        <ReCAPTCHA
          sitekey={siteKey}
          onChange={(value) => setRecaptchaValue(value || "")}
        />
      ) : null}
      {errorMessage ? <p className="contact-form-hint">{errorMessage}</p> : null}
      {serverError ? <p className="contact-form-error">{serverError}</p> : null}

      <p className="contact-form-hint">
        By sending this form you agree that we may use your name, email, and
        phone to reply. Read the <a href="/privacy/">Privacy Policy</a> and{" "}
        <a href="/terms/">Terms of Use</a>.
      </p>

      <button type="submit" disabled={isLoading} className="contact-form-submit">
        {isLoading ? "Sending..." : "Enroll Now"}
        <SubmitArrowIcon />
      </button>
    </form>
  );
}
