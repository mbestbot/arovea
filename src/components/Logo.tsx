import Link from "next/link";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex flex-col leading-none">
      <span
        className={`font-display text-2xl tracking-tight ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        Arovea
        <span className={dark ? "text-accent-contrast" : "text-accent"}>.</span>
      </span>
      <span
        className={`mt-0.5 text-[0.6rem] font-semibold tracking-[0.3em] uppercase ${
          dark ? "text-white/60" : "text-ink-muted"
        }`}
      >
        Media Works
      </span>
    </Link>
  );
}
