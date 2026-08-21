import Image from "next/image";
import type { PortfolioItem } from "@/lib/site-config";

export default function PortfolioTile({
  item,
  className = "",
}: {
  item: PortfolioItem;
  className?: string;
}) {
  const content = (
    <div
      className={`group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_18px_40px_-24px_rgba(28,36,48,0.5)] transition-shadow duration-500 hover:shadow-[0_28px_60px_-28px_rgba(28,36,48,0.65)] ${className}`}
    >
      {item.image ? (
        <>
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="absolute inset-0 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
            style={{
              background: `linear-gradient(155deg, hsl(${item.hue} 22% 16%) 0%, hsl(218 24% 26%) 45%, hsl(${item.hue + 20} 20% 10%) 100%)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 transition-colors duration-500 group-hover:ring-white/25" />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <p className="text-[0.65rem] font-semibold tracking-[0.2em] uppercase text-white/55">
          {item.category}
        </p>
        <h3 className="font-display mt-1.5 text-xl text-white">{item.title}</h3>
        <p className="mt-1 text-sm text-white/55">{item.client}</p>
        <span className="mt-4 inline-flex translate-y-2 items-center gap-1.5 text-xs font-semibold tracking-wide text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View project
          <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </div>
  );

  if (item.link) {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block transition-transform hover:no-underline"
      >
        {content}
      </a>
    );
  }

  return content;
}
