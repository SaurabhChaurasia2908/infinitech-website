"use client";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919619404202?text=Hi%20Infinitech%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
      target="_blank"
      rel="noreferrer"
      aria-label="Talk to us on WhatsApp"
      className="group fixed bottom-24 right-4 z-50 inline-flex h-[52px] items-center rounded-full bg-[#25D366] p-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(37,211,102,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:pr-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 shrink-0"
      >
        <path
          d="M12.002 2C6.486 2 2 6.478 2 11.984c0 1.763.462 3.485 1.34 5.002L2 22l5.152-1.318A9.96 9.96 0 0 0 12.002 22C17.515 22 22 17.522 22 12.016 22 6.478 17.515 2 12.002 2Zm5.838 14.122c-.245.69-1.434 1.32-1.99 1.404-.508.076-1.15.108-1.856-.118-.428-.136-.978-.318-1.685-.622-2.966-1.276-4.903-4.26-5.05-4.457-.147-.196-1.204-1.6-1.204-3.052 0-1.452.762-2.165 1.032-2.46.27-.295.59-.368.786-.368.197 0 .394.002.566.01.182.009.426-.069.666.508.246.59.836 2.04.91 2.188.074.147.123.32.024.516-.098.197-.147.32-.295.492-.147.172-.31.384-.442.516-.148.147-.302.307-.13.602.172.295.766 1.263 1.645 2.045 1.13 1.006 2.084 1.318 2.38 1.466.295.147.467.123.64-.074.172-.197.737-.86.934-1.155.197-.295.394-.246.664-.148.27.099 1.721.811 2.016.959.295.147.492.221.566.344.073.123.073.713-.172 1.403Z"
          fill="currentColor"
        />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[110px] group-hover:opacity-100">
        Talk to Us
      </span>
    </a>
  );
}
