"use client";

import "react-phone-input-2/lib/style.css";
import { FormEvent, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import PhoneInput, { CountryData } from "react-phone-input-2";
import type { ReCAPTCHAProps } from "react-google-recaptcha";
import { validateEmail } from "@/app/(lib)/types";

const ReCAPTCHA = dynamic<ReCAPTCHAProps>(
  () => import("react-google-recaptcha"),
  { ssr: false },
);

const inputClass =
  "w-full rounded-xl border border-[#EFE6DC] bg-white px-4 py-3 text-sm text-[#1C2430] outline-none placeholder:text-[#9AA1A9] focus:border-[#F5A018]";

export default function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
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
      company.trim() !== "" &&
      message.trim() !== "" &&
      (!siteKey || !!recaptchaValue);
    if (!isValid) {
      setErrorMessage(siteKey && !recaptchaValue ? "Please complete the ReCAPTCHA." : "Please fill out all fields.");
      return;
    }
    if (isLoading) return;
    setErrorMessage("");

    const api = process.env.NEXT_PUBLIC_API_URL;
    if (!api) {
      setServerError("Set NEXT_PUBLIC_API_URL before submitting.");
      return;
    }

    try {
      setIsLoading(true);
      setServerError("");
      const response = await fetch(api, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          phone: phone || "N/A",
          message,
          type: process.env.NEXT_PUBLIC_LEAD_TYPE || "Infinitech HomePage",
          recaptchaToken: recaptchaValue,
          server: process.env.NEXT_PUBLIC_SERVER,
          duedlKey: process.env.NEXT_PUBLIC_LEAD_KEY || "INFINITECH",
        }),
      });

      const responseData = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(responseData.message || "Request failed");
      }
      router.push("/thankyou");
    } catch (error) {
      console.error("Error submitting form:", error);
      setServerError("An unexpected error has occurred!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-[#F0E7DC] bg-white p-6 shadow-[0_12px_32px_rgba(28,28,28,0.04)]"
    >
      <input
        className={inputClass}
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className={inputClass}
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setEmailError(
            !e.target.value || validateEmail(e.target.value) ? "" : "Invalid email format.",
          );
        }}
        required
      />
      {emailError ? <p className="text-sm text-red-400">{emailError}</p> : null}
      <PhoneInput
        country="in"
        value={phone.replace(/\s/g, "")}
        onChange={handlePhoneChange}
        inputStyle={{
          width: "100%",
          height: "46px",
          background: "#fff",
          color: "#1C2430",
          border: "1px solid #EFE6DC",
          borderRadius: "12px",
        }}
        buttonStyle={{
          background: "#fff",
          border: "1px solid #EFE6DC",
          borderRadius: "12px 0 0 12px",
        }}
      />
      <input
        className={inputClass}
        placeholder="Course interest"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
      />
      <textarea
        className={`${inputClass} min-h-28`}
        placeholder="What do you want to learn?"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      {siteKey ? (
        <ReCAPTCHA sitekey={siteKey} onChange={(value) => setRecaptchaValue(value || "")} />
      ) : null}
      {errorMessage ? <p className="text-sm text-[#8A929B]">{errorMessage}</p> : null}
      {serverError ? <p className="text-sm text-red-400">{serverError}</p> : null}
      <button
        type="submit"
        disabled={isLoading}
        className="demo-btn flex w-full"
      >
        {isLoading ? "Sending..." : "Book Free Demo Class"}
      </button>
    </form>
  );
}
