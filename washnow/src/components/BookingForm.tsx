"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, Pencil } from "lucide-react";
import { categories, plans, rupees, services, type CategoryId } from "@/data/pricing";
import { summaryMessage, whatsappUrl } from "@/lib/whatsapp";

const times = ["6:00 to 8:00 AM", "8:00 to 10:00 AM", "10:00 AM to 12:00 PM", "12:00 to 2:00 PM", "2:00 to 4:00 PM", "4:00 to 6:00 PM"];
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

const empty = { name: "", phone: "", category: "", type: "", mode: "once", item: "", date: "", time: "", location: "", notes: "" };
type Values = typeof empty;
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  const digits = v.phone.replace(/[\s()-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a 10-digit mobile number.";
  if (!v.category) e.category = "Choose your vehicle size.";
  if (!v.type) e.type = "Choose your vehicle type.";
  if (!v.item) e.item = v.mode === "once" ? "Choose a service." : "Choose a monthly plan.";
  if (!v.date) e.date = "Choose a date.";
  else if (v.date < today()) e.date = "Choose today or a later date.";
  if (!v.time) e.time = "Choose a time.";
  if (v.location.trim().length < 5) e.location = "Enter your society or building and area.";
  return e;
}

export function BookingForm() {
  const params = useSearchParams();
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [review, setReview] = useState(false);
  const [minDate, setMinDate] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);

  useEffect(() => setMinDate(today()), []);
  // Pre-fill from links such as /book?service=... or /book?plan=...
  useEffect(() => {
    const s = services.find((x) => x.id === params.get("service"));
    const p = plans.find((x) => x.id === params.get("plan"));
    if (p) setV((o) => ({ ...o, mode: "monthly", item: p.id }));
    else if (s) setV((o) => ({ ...o, mode: "once", item: s.id }));
  }, [params]);
  useEffect(() => { if (review) summary.current?.focus(); }, [review]);

  const set = (key: keyof Values, value: string) => {
    setV((o) => ({
      ...o, [key]: value,
      ...(key === "category" ? { type: "" } : {}),
      ...(key === "mode" ? { item: "" } : {}),
    }));
    setErrors((o) => ({ ...o, [key]: undefined }));
  };

  const options = v.mode === "once" ? services : plans;
  const chosen = options.find((o) => o.id === v.item);
  const category = categories.find((c) => c.id === v.category);
  const price = chosen && category ? `${rupees(chosen.prices[category.id as CategoryId])}${v.mode === "monthly" ? " a month" : ""}` : "";

  const rows: [string, string][] = [
    ["Name", v.name.trim()],
    ["WhatsApp number", v.phone.trim()],
    ["Vehicle category", category?.label ?? ""],
    ["Vehicle type", v.type],
    ["Booking", v.mode === "once" ? "One-time wash" : "Monthly package"],
    [v.mode === "once" ? "Service" : "Plan", chosen?.name ?? ""],
    ["Price", price],
    [v.mode === "once" ? "Preferred date" : "Preferred first visit", v.date && new Date(`${v.date}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })],
    ["Preferred time", v.time],
    ["Parking location", v.location.trim()],
    ["Instructions", v.notes.trim()],
  ];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else setReview(true);
  }

  const a11y = (k: keyof Values) => ({ name: k, value: v[k], "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const change = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value);
  const err = (k: keyof Values) => errors[k] && <span id={`${k}-error`} className="error block">{errors[k]}</span>;

  if (review) {
    return (
      <div ref={summary} tabIndex={-1} className="panel">
        <h2>Check your booking</h2>
        <p className="mt-2 text-moss">Your booking is not confirmed yet. Send it on WhatsApp, then wait for our reply.</p>
        <dl className="my-6">
          {rows.filter(([, val]) => val).map(([k, val]) => (
            <div key={k} className="grid gap-x-4 border-t border-sage py-3 sm:grid-cols-[13rem_1fr]">
              <dt className="text-moss">{k}</dt><dd className="font-semibold break-words whitespace-pre-line">{val}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a className="btn btn-primary" target="_blank" rel="noopener noreferrer" href={whatsappUrl(summaryMessage("New booking request for Wash Now", rows))}>
            <MessageCircle size={20} aria-hidden />Send on WhatsApp
          </a>
          <button type="button" className="btn btn-line" onClick={() => setReview(false)}><Pencil size={18} aria-hidden />Edit details</button>
        </div>
      </div>
    );
  }

  const label = "block font-semibold";
  return (
    <form ref={form} onSubmit={submit} noValidate className="panel grid gap-5 sm:grid-cols-2">
      {Object.values(errors).some(Boolean) && <p role="alert" className="error !text-base sm:col-span-2">Please fix the fields marked below.</p>}
      <label className={label}>Your name<input className="field" autoComplete="name" {...a11y("name")} onChange={change("name")} />{err("name")}</label>
      <label className={label}>WhatsApp number<input className="field" type="tel" inputMode="tel" autoComplete="tel" {...a11y("phone")} onChange={change("phone")} />{err("phone")}</label>
      <label className={label}>Vehicle category
        <select className="field" {...a11y("category")} onChange={change("category")}>
          <option value="">Choose size</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>{err("category")}
      </label>
      <label className={label}>Vehicle type
        <select className="field disabled:bg-sage" disabled={!category} {...a11y("type")} onChange={change("type")}>
          <option value="">{category ? "Choose type" : "Choose category first"}</option>
          {category?.types.map((t) => <option key={t}>{t}</option>)}
        </select>{err("type")}
      </label>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">One-time wash or monthly package?</legend>
        <div className="grid grid-cols-2 gap-3">
          {[["once", "One-time wash"], ["monthly", "Monthly package"]].map(([id, text]) => (
            <label key={id} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-[#8a998f] px-3 has-checked:border-forest has-checked:bg-lime">
              <input type="radio" name="mode" className="accent-forest" checked={v.mode === id} onChange={() => set("mode", id)} />{text}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={`${label} sm:col-span-2`}>{v.mode === "once" ? "Service" : "Monthly plan"}
        <select className="field" {...a11y("item")} onChange={change("item")}>
          <option value="">{v.mode === "once" ? "Choose a service" : "Choose a plan"}</option>
          {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>{err("item")}
      </label>
      {price && <p className="rounded-xl bg-sage px-4 py-3 sm:col-span-2" aria-live="polite">Price: <strong className="text-xl">{price}</strong></p>}
      <label className={label}>{v.mode === "once" ? "Preferred date" : "Preferred first visit"}<input className="field" type="date" min={minDate} {...a11y("date")} onChange={change("date")} />{err("date")}</label>
      <label className={label}>Preferred time
        <select className="field" {...a11y("time")} onChange={change("time")}>
          <option value="">Choose a time</option>
          {times.map((t) => <option key={t}>{t}</option>)}
        </select>{err("time")}
      </label>
      <label className={`${label} sm:col-span-2`}>Society, apartment or parking location
        <textarea className="field" rows={2} placeholder="Building name, parking spot, area" {...a11y("location")} onChange={change("location")} />{err("location")}
      </label>
      <label className={`${label} sm:col-span-2`}>Additional instructions <span className="font-normal text-moss">(optional)</span>
        <textarea className="field" rows={3} {...a11y("notes")} onChange={change("notes")} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full">Review Booking</button>
      </div>
    </form>
  );
}
