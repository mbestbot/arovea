import type { Testimonial } from "@/lib/site-config";

export default function TestimonialCard({
  t,
  dark = false,
}: {
  t: Testimonial;
  dark?: boolean;
}) {
  return (
    <figure className={`card flex h-full flex-col p-8 ${dark ? "card-dark" : ""}`}>
      <span
        className={`font-display text-5xl leading-none ${
          dark ? "text-white/25" : "text-accent-soft"
        }`}
        aria-hidden="true"
      >
        &ldquo;
      </span>
      <blockquote
        className={`mt-2 flex-1 text-base leading-relaxed ${
          dark ? "text-white/85" : "text-ink"
        }`}
      >
        {t.quote}
      </blockquote>
      <figcaption
        className={`mt-6 border-t pt-4 ${dark ? "border-white/10" : "border-border"}`}
      >
        <p className={`text-sm font-semibold ${dark ? "text-white" : "text-ink"}`}>
          {t.name}
        </p>
        <p className={`text-xs ${dark ? "text-white/55" : "text-ink-muted"}`}>
          {t.role}
        </p>
      </figcaption>
    </figure>
  );
}
