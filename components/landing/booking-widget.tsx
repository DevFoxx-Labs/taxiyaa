"use client";

import { useId, useState, type FormEvent } from "react";
import {
  AirplaneTakeOff01Icon,
  Bus01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Route02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { telHref, whatsappHref } from "@/lib/settings/links";
import type { BookingCopy } from "./home-copy";
import { Icon } from "./icon";

/*
 * Hero booking widget (docs/LANDING_REDESIGN.md §5).
 *
 * Until PRD Phase 1 ships, submitting opens WhatsApp with the trip formatted as
 * a message to the dispatch number. Nothing is sent to or stored on this
 * website, and the notice under the button says exactly that. When Phase 1
 * adds the server-side enquiry (ENQ-01), only `submitEnquiry` below changes.
 */

type Tab = "outstation" | "airport" | "local" | "group";

/* Labels come from home-copy.ts (`t.tabs`); the ids are the internal keys. */
const TABS: { id: Tab; icon: IconSvgElement }[] = [
  { id: "outstation", icon: Route02Icon },
  { id: "airport", icon: AirplaneTakeOff01Icon },
  { id: "local", icon: Clock01Icon },
  { id: "group", icon: Bus01Icon },
];

type Fields = {
  name: string;
  phone: string;
  from: string;
  to: string;
  tripType: "One way" | "Round trip";
  date: string;
  time: string;
  returnDate: string;
  airportDirection: "Pickup from airport" | "Drop to airport";
  terminal: "Terminal 1" | "Terminal 2";
  address: string;
  hours: string;
  passengers: string;
  vehicle: string;
};

const INITIAL: Fields = {
  name: "",
  phone: "",
  from: "Mumbai",
  to: "",
  tripType: "One way",
  date: "",
  time: "",
  returnDate: "",
  airportDirection: "Drop to airport",
  terminal: "Terminal 2",
  address: "",
  // Set from the page's language on first render (see BookingWidget).
  hours: "",
  passengers: "",
  vehicle: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

/** Indian mobile: optional +91 / 91 / 0, then 10 digits starting 6–9. */
const MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

function todayIso(): string {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function validate(tab: Tab, f: Fields, m: BookingCopy["errors"]): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = m.name;
  if (!MOBILE.test(f.phone.replace(/[\s-]/g, ""))) e.phone = m.phone;
  if (!f.date) e.date = m.date;
  else if (f.date < todayIso()) e.date = m.pastDate;
  if (tab === "outstation" || tab === "group") {
    if (f.from.trim().length < 2) e.from = m.from;
    if (f.to.trim().length < 2) e.to = m.to;
  }
  if (tab === "outstation" && f.tripType === "Round trip" && f.returnDate && f.returnDate < f.date) {
    e.returnDate = m.returnDate;
  }
  if ((tab === "airport" || tab === "local") && f.address.trim().length < 3) e.address = m.address;
  if (tab === "group") {
    const n = Number(f.passengers);
    if (!Number.isInteger(n) || n < 1 || n > 200) e.passengers = m.passengers;
  }
  return e;
}

/** The WhatsApp message, in the page's language (`t`). Values stay as typed. */
function compose(tab: Tab, f: Fields, t: BookingCopy): string {
  const m = t.message;
  const lines = [m.hello, ""];
  const add = (label: string, value: string) => value.trim() && lines.push(`${label}: ${value.trim()}`);
  const tripType = f.tripType === "One way" ? t.oneWay : t.roundTrip;
  const direction = f.airportDirection === "Drop to airport" ? t.dropToAirport : t.pickupFromAirport;
  const terminal = f.terminal === "Terminal 1" ? t.terminal1 : t.terminal2;
  add(m.trip, t.tabs[tab]);
  if (tab === "outstation") {
    add(m.from, f.from);
    add(m.to, f.to);
    add(m.type, tripType);
  }
  if (tab === "airport") {
    add(m.transfer, `${direction}, ${terminal}`);
    add(f.airportDirection === "Drop to airport" ? m.pickupAddress : m.dropAddress, f.address);
  }
  if (tab === "local") {
    add(m.pickup, f.address);
    add(m.hours, f.hours);
  }
  if (tab === "group") {
    add(m.from, f.from);
    add(m.to, f.to);
    add(m.people, f.passengers);
  }
  add(m.date, f.date);
  add(m.time, f.time);
  if (tab === "outstation" && f.tripType === "Round trip") add(m.return, f.returnDate);
  add(m.car, f.vehicle);
  lines.push("");
  add(m.name, f.name);
  add(m.phone, f.phone);
  return lines.join("\n");
}

const input =
  "h-11 w-full rounded-xl border border-line-strong bg-ink/70 px-3.5 text-[15px] text-white placeholder:text-white/35 transition focus:border-accent focus:outline-none aria-[invalid=true]:border-stop";
const labelCls = "mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted";

type Props = {
  whatsappE164: string | null;
  phone: { display: string; e164: string } | null;
  vehicleOptions: string[];
  /** Words for this page's language (home-copy.ts `booking`). */
  t: BookingCopy;
};

export function BookingWidget({ whatsappE164, phone, vehicleOptions, t }: Props) {
  const uid = useId();
  const [tab, setTab] = useState<Tab>("outstation");
  // The last vehicle option is "Not sure — suggest one" in every language.
  const [f, setF] = useState<Fields>(() => ({ ...INITIAL, hours: t.hours[0], vehicle: vehicleOptions[vehicleOptions.length - 1] }));
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setF((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(tab, f, t.errors);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (!whatsappE164) return;
    window.open(whatsappHref(whatsappE164, compose(tab, f, t)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  /** Props for one text-like field: id, value, error wiring. */
  const field = (key: keyof Fields) => ({
    id: `${uid}-${key}`,
    value: f[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-err` : undefined,
  });
  const err = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-1 text-xs text-stop">
        {errors[key]}
      </p>
    ) : null;

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center lg:min-h-[300px] justify-center p-6 text-center" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ink">
          <Icon icon={CheckmarkCircle02Icon} size={28} />
        </span>
        <h2 className="font-wide mt-5 text-2xl font-black">{t.sentTitle}</h2>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">
          {t.sentBefore}
          <span className="text-white">{t.sentKey}</span>
          {t.sentAfter}
        </p>
        {phone && (
          <a href={telHref(phone.e164)} className="mt-5 text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {t.didntOpen} {phone.display}
          </a>
        )}
        <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm text-muted underline underline-offset-4 hover:text-white">
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submitEnquiry} noValidate className="p-5 sm:p-6 lg:p-7" aria-labelledby={`${uid}-title`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 id={`${uid}-title`} className="font-wide text-lg font-black uppercase tracking-tight sm:text-xl">
          {t.title}
        </h2>

      <fieldset className="md:w-[460px]">
        <legend className="sr-only">{t.tripTypeLegend}</legend>
        <div className="grid grid-cols-4 gap-1 rounded-2xl border border-line bg-ink/70 p-1">
          {TABS.map((tb) => (
            <label
              key={tb.id}
              className="flex cursor-pointer flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-semibold text-muted transition has-[:checked]:bg-accent has-[:checked]:text-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent sm:text-xs"
            >
              <input type="radio" name={`${uid}-tab`} value={tb.id} checked={tab === tb.id} onChange={() => setTab(tb.id)} className="sr-only" />
              <Icon icon={tb.icon} size={18} />
              {t.tabs[tb.id]}
            </label>
          ))}
        </div>
      </fieldset>
      </div>

      {/* Minimum body height per breakpoint so switching tabs never shifts the page (CLS). */}
      <div className="mt-5 grid min-h-[360px] content-start gap-3 sm:min-h-[260px] sm:grid-cols-2 lg:min-h-[150px] lg:grid-cols-4">
        {(tab === "outstation" || tab === "group") && (
          <>
            <div className="relative">
              <label htmlFor={`${uid}-from`} className={labelCls}>{t.from}</label>
              <input {...field("from")} onChange={(e) => set("from", e.target.value)} className={input} autoComplete="address-level2" />
              {err("from")}
            </div>
            <div>
              <label htmlFor={`${uid}-to`} className={labelCls}>{t.to}</label>
              <input {...field("to")} onChange={(e) => set("to", e.target.value)} className={input} placeholder={t.toPlaceholder} />
              {err("to")}
            </div>
          </>
        )}

        {tab === "outstation" && (
          <div className="sm:col-span-2">
            <span className={labelCls}>{t.trip}</span>
            <div className="grid grid-cols-2 gap-2">
              {(["One way", "Round trip"] as const).map((v) => (
                <label key={v} className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-line-strong text-sm text-white/80 transition has-[:checked]:border-accent has-[:checked]:text-accent has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                  <input type="radio" name={`${uid}-tripType`} className="sr-only" checked={f.tripType === v} onChange={() => set("tripType", v)} />
                  {v === "One way" ? t.oneWay : t.roundTrip}
                </label>
              ))}
            </div>
          </div>
        )}

        {tab === "airport" && (
          <>
            <div>
              <label htmlFor={`${uid}-airportDirection`} className={labelCls}>{t.transfer}</label>
              <select {...field("airportDirection")} onChange={(e) => set("airportDirection", e.target.value as Fields["airportDirection"])} className={input}>
                <option value="Drop to airport">{t.dropToAirport}</option>
                <option value="Pickup from airport">{t.pickupFromAirport}</option>
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-terminal`} className={labelCls}>{t.terminal}</label>
              <select {...field("terminal")} onChange={(e) => set("terminal", e.target.value as Fields["terminal"])} className={input}>
                <option value="Terminal 2">{t.terminal2}</option>
                <option value="Terminal 1">{t.terminal1}</option>
              </select>
            </div>
          </>
        )}

        {(tab === "airport" || tab === "local") && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-address`} className={labelCls}>
              {tab === "airport" && f.airportDirection === "Pickup from airport" ? t.dropAddress : t.pickupAddress}
            </label>
            <input {...field("address")} onChange={(e) => set("address", e.target.value)} className={input} placeholder={t.addressPlaceholder} autoComplete="street-address" />
            {err("address")}
          </div>
        )}

        {tab === "local" && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-hours`} className={labelCls}>{t.howLong}</label>
            <select {...field("hours")} onChange={(e) => set("hours", e.target.value)} className={input}>
              {t.hours.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </div>
        )}

        {tab === "group" && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-passengers`} className={labelCls}>{t.people}</label>
            <input {...field("passengers")} onChange={(e) => set("passengers", e.target.value)} className={input} inputMode="numeric" placeholder={t.peoplePlaceholder} />
            {err("passengers")}
          </div>
        )}

        <div>
          <label htmlFor={`${uid}-date`} className={labelCls}>{t.date}</label>
          <input {...field("date")} type="date" onChange={(e) => set("date", e.target.value)} className={`${input} [color-scheme:dark]`} />
          {err("date")}
        </div>
        <div>
          <label htmlFor={`${uid}-time`} className={labelCls}>{t.time}</label>
          <input {...field("time")} type="time" onChange={(e) => set("time", e.target.value)} className={`${input} [color-scheme:dark]`} />
        </div>

        {tab === "outstation" && f.tripType === "Round trip" && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-returnDate`} className={labelCls}>{t.returnDate}</label>
            <input {...field("returnDate")} type="date" onChange={(e) => set("returnDate", e.target.value)} className={`${input} [color-scheme:dark]`} />
            {err("returnDate")}
          </div>
        )}

        {tab !== "group" && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-vehicle`} className={labelCls}>{t.car}</label>
            <select {...field("vehicle")} onChange={(e) => set("vehicle", e.target.value)} className={input}>
              {vehicleOptions.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor={`${uid}-name`} className={labelCls}>{t.name}</label>
          <input {...field("name")} onChange={(e) => set("name", e.target.value)} className={input} autoComplete="name" />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelCls}>{t.mobile}</label>
          <input {...field("phone")} type="tel" inputMode="tel" onChange={(e) => set("phone", e.target.value)} className={input} autoComplete="tel" placeholder="98xxxxxxxx" />
          {err("phone")}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-8">
      {whatsappE164 ? (
        <button
          type="submit"
          className="font-wide inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-8 text-sm font-bold uppercase tracking-wide text-ink transition hover:-translate-y-0.5 hover:bg-accent-deep lg:w-auto"
        >
          <Icon icon={WhatsappIcon} size={20} /> {t.submit}
        </button>
      ) : phone ? (
        <a
          href={telHref(phone.e164)}
          className="font-wide inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-8 text-sm font-bold uppercase tracking-wide text-ink lg:w-auto"
        >
          <Icon icon={Call02Icon} size={20} /> {t.callPrefix} {phone.display}
        </a>
      ) : null}

      <p className="text-[11px] leading-relaxed text-muted lg:max-w-xl">
        {t.notice}
      </p>
      </div>
    </form>
  );
}
