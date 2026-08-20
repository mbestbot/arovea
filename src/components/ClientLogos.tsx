import { clientLogos } from "@/lib/site-config";

export default function ClientLogos({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4 ${
        dark ? "border-white/10 bg-white/10" : "border-border bg-border"
      }`}
    >
      {clientLogos.map((name) => (
        <div
          key={name}
          className={`group flex h-28 items-center justify-center px-4 text-center transition-colors duration-300 ${
            dark ? "bg-charcoal-2 hover:bg-white/5" : "bg-surface hover:bg-surface-muted"
          }`}
        >
          <span
            className={`font-display text-sm transition-colors duration-300 ${
              dark
                ? "text-white/55 group-hover:text-white"
                : "text-ink-muted group-hover:text-ink"
            }`}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}
