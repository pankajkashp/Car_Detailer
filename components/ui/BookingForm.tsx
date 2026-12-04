"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { booking } from "@/content/site";
import { bookingMessage, whatsappLink, type BookingFields } from "@/lib/contact";

type Mode = "book" | "estimate";
type Key = keyof BookingFields;

export const SERVICE_EVENT = "ng:service";

const empty: BookingFields = { name: "", phone: "", car: "", size: "", service: "", date: "", notes: "" };

const need: Record<Mode, Key[]> = {
  book: ["name", "phone", "car", "size", "service"],
  estimate: ["size", "service"],
};

const field =
  "mt-2 h-12 w-full rounded-sm border bg-ink px-4 text-bone placeholder:text-steel transition-colors duration-300 focus:border-bone focus:outline-none";

export default function BookingForm() {
  const id = useId();
  const [mode, setMode] = useState<Mode>("book");
  const [f, setF] = useState<BookingFields>(empty);
  const [errors, setErrors] = useState<Partial<Record<Key, boolean>>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const on = (e: Event) => {
      const service = (e as CustomEvent<string>).detail;
      setMode("book");
      setF((v) => ({ ...v, service }));
    };
    window.addEventListener(SERVICE_EVENT, on);
    return () => window.removeEventListener(SERVICE_EVENT, on);
  }, []);

  const set = (k: Key, v: string) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: false }));
  };

  const shows = (k: Key) => mode === "book" || ["car", "size", "service", "notes"].includes(k);
  const required = (k: Key) => need[mode].includes(k);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bad = Object.fromEntries(need[mode].map((k) => [k, !f[k]?.trim()])) as Partial<Record<Key, boolean>>;
    setErrors(bad);
    const first = need[mode].find((k) => bad[k]);
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const data = mode === "book" ? f : { ...f, name: "", phone: "", date: "" };
    window.open(whatsappLink(bookingMessage(mode, data)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const label = (k: Key) => (
    <span className="text-label flex justify-between text-steel">
      <span>{booking.fields[k]}</span>
      {!required(k) && <span className="text-steel">{booking.optional}</span>}
    </span>
  );

  const err = (k: Key) =>
    errors[k] ? (
      <span id={`${id}-${k}-err`} className="text-label mt-2 block text-bone">
        {booking.required}
      </span>
    ) : null;

  const aria = (k: Key) => ({
    id: `${id}-${k}`,
    "aria-required": required(k) || undefined,
    "aria-invalid": errors[k] || undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });

  const border = (k: Key) => (errors[k] ? "border-bone" : "border-line");

  return (
    <form noValidate onSubmit={submit} className="rounded-sm border border-line bg-graphite p-5 md:p-8">
      <div role="radiogroup" aria-label="Request type" className="grid grid-cols-2 gap-px rounded-sm border border-line bg-line">
        {(["book", "estimate"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            onClick={() => {
              setMode(m);
              setErrors({});
              setSent(false);
            }}
            className={`text-label h-12 transition-colors duration-300 ${mode === m ? "bg-ink text-bone" : "bg-graphite text-steel hover:text-bone"}`}
          >
            {booking.modes[m]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {shows("name") && (
          <label className="block">
            {label("name")}
            <input {...aria("name")} autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} className={`${field} ${border("name")}`} />
            {err("name")}
          </label>
        )}
        {shows("phone") && (
          <label className="block">
            {label("phone")}
            <input
              {...aria("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={f.phone}
              onChange={(e) => set("phone", e.target.value)}
              className={`${field} ${border("phone")}`}
            />
            {err("phone")}
          </label>
        )}
        <label className="block md:col-span-2">
          {label("car")}
          <input
            {...aria("car")}
            value={f.car}
            placeholder={booking.carHint}
            onChange={(e) => set("car", e.target.value)}
            className={`${field} ${border("car")}`}
          />
          {err("car")}
        </label>

        <fieldset className="md:col-span-2" aria-invalid={errors.size || undefined} aria-describedby={errors.size ? `${id}-size-err` : undefined}>
          <legend className="w-full">{label("size")}</legend>
          <div className="mt-2 grid grid-cols-3 gap-px rounded-sm border border-line bg-line">
            {booking.sizes.map((s, i) => (
              <label
                key={s}
                className={`text-label relative flex h-12 cursor-pointer items-center justify-center transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal ${
                  f.size === s ? "bg-ink text-bone" : "bg-graphite text-steel hover:text-bone"
                }`}
              >
                <input
                  id={i === 0 ? `${id}-size` : undefined}
                  type="radio"
                  name={`${id}-size`}
                  value={s}
                  checked={f.size === s}
                  onChange={() => set("size", s)}
                  className="sr-only"
                />
                {s}
              </label>
            ))}
          </div>
          {err("size")}
        </fieldset>

        <label className="block">
          {label("service")}
          <select {...aria("service")} value={f.service} onChange={(e) => set("service", e.target.value)} className={`${field} ${border("service")} appearance-none`}>
            <option value="">Choose</option>
            {booking.services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {err("service")}
        </label>
        {shows("date") && (
          <label className="block">
            {label("date")}
            <input {...aria("date")} type="date" value={f.date} onChange={(e) => set("date", e.target.value)} className={`${field} ${border("date")} [color-scheme:dark]`} />
          </label>
        )}
        <label className="block md:col-span-2">
          {label("notes")}
          <textarea
            {...aria("notes")}
            rows={3}
            value={f.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={`${field} ${border("notes")} h-auto py-3`}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <button type="submit" className="text-label inline-flex h-12 items-center justify-center rounded-sm bg-signal px-6 font-medium text-ink">
          {booking.submit[mode]}
        </button>
        <p aria-live="polite" className="max-w-sm text-steel">
          {sent ? booking.sent : null}
        </p>
      </div>
    </form>
  );
}
