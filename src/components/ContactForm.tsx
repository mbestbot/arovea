"use client";

import { useState, type FormEvent } from "react";
import { services, siteConfig, whatsappLink } from "@/lib/site-config";

const eventTypes = [
  "Corporate Shoot",
  "Product Photography",
  "Event Coverage",
  "Brand Film",
  "Social Media Content",
  "Advertising Campaign",
  "Other",
];

const budgets = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
  "Not sure yet",
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  budget: string;
  service: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  eventDate: "",
  location: "",
  budget: "",
  service: "",
  message: "",
};

function buildMessage(form: FormState) {
  const lines = [
    `Hi Arovea Media Works, I'd like to enquire about a project.`,
    ``,
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    form.eventType && `Event type: ${form.eventType}`,
    form.eventDate && `Event date: ${form.eventDate}`,
    form.location && `Location: ${form.location}`,
    form.budget && `Budget: ${form.budget}`,
    form.service && `Service required: ${form.service}`,
    form.message && `Notes: ${form.message}`,
  ].filter(Boolean);
  return lines.join("\n");
}

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition-all duration-200 hover:border-accent/30 focus:border-accent focus:ring-4 focus:ring-accent/10";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = buildMessage(form);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    "Project enquiry — " + (form.name || "New enquiry")
  )}&body=${encodeURIComponent(buildMessage(form))}`;

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Name
          </label>
          <input
            required
            value={form.name}
            onChange={update("name")}
            className={inputClass}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Phone
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            className={inputClass}
            placeholder="+91"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
          Email
        </label>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          className={inputClass}
          placeholder="you@company.com"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Event / project type
          </label>
          <select value={form.eventType} onChange={update("eventType")} className={inputClass}>
            <option value="">Select one</option>
            {eventTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Date
          </label>
          <input
            type="date"
            value={form.eventDate}
            onChange={update("eventDate")}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Location
          </label>
          <input
            value={form.location}
            onChange={update("location")}
            className={inputClass}
            placeholder="City"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
            Budget
          </label>
          <select value={form.budget} onChange={update("budget")} className={inputClass}>
            <option value="">Select a range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
          Service required
        </label>
        <select value={form.service} onChange={update("service")} className={inputClass}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-muted uppercase">
          Tell us more
        </label>
        <textarea
          value={form.message}
          onChange={update("message")}
          rows={4}
          className={inputClass}
          placeholder="A little about your brand and what you need"
        />
      </div>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-accent/25 transition-all duration-300 hover:bg-charcoal-2 hover:shadow-md hover:shadow-accent/30 active:scale-[0.98]"
        >
          Send via WhatsApp
        </button>
        <a
          href={mailHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:border-accent/40 hover:bg-surface-muted active:scale-[0.98]"
        >
          Send via Email
        </a>
      </div>
    </form>
  );
}
