"use client";

import { SERVICE_EVENT } from "@/components/ui/BookingForm";
import { booking } from "@/content/site";

export default function PackagePick({ service }: { service: string }) {
  return (
    <a
      href="#book"
      aria-label={`${booking.pick}: ${service}`}
      onClick={() => window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: service }))}
      className="text-label mt-8 inline-flex min-h-11 items-center gap-2 self-start text-bone underline decoration-line underline-offset-8 transition-colors duration-300 hover:decoration-bone"
    >
      {booking.pick}
      <span aria-hidden>&rarr;</span>
    </a>
  );
}
