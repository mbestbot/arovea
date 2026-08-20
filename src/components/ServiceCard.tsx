import type { Service } from "@/lib/site-config";

const EASE = "cubic-bezier(0.22,1,0.36,1)";

export default function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <div
      className="group relative flex h-full min-h-[220px] flex-col rounded-[16px] border bg-white p-6 transition-[transform,border-color] duration-[450ms] !border-[rgba(11,31,51,0.12)] hover:-translate-y-[3px] hover:!border-[rgba(11,31,51,0.32)] sm:min-h-[250px] lg:min-h-[270px]"
      style={{ transitionTimingFunction: EASE }}
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-sm tabular-nums text-[#8FA4C1]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          aria-hidden="true"
          className="text-base leading-none text-[#0B1F33] opacity-0 transition-[transform,opacity] duration-[450ms] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:opacity-100"
          style={{ transitionTimingFunction: EASE }}
        >
          &#8599;
        </span>
      </div>

      <div className="mt-4 h-px w-full bg-[rgba(11,31,51,0.1)]" />

      <h3
        className="font-display mt-5 text-xl text-[#0B1F33] transition-transform duration-[450ms] group-hover:-translate-y-0.5"
        style={{ transitionTimingFunction: EASE }}
      >
        {service.name}
      </h3>

      {/* Media preview — reveals on hover. Swap the placeholder gradient
          below for a real still/clip once production imagery exists for
          this service (per-slug asset can key off `service.slug`). */}
      <div
        className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[450ms] group-hover:grid-rows-[1fr]"
        style={{ transitionTimingFunction: EASE }}
      >
        <div className="overflow-hidden">
          <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-[10px]">
            <div
              className="absolute inset-0 scale-100 transition-transform duration-[450ms] group-hover:scale-[1.03]"
              style={{
                transitionTimingFunction: EASE,
                background:
                  "linear-gradient(155deg, #0B1F33 0%, #1B2C40 45%, #0B0D10 100%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/60 via-transparent to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
          </div>
        </div>
      </div>

      <p
        className="mt-3 flex-1 text-sm leading-relaxed text-[#667085] transition-colors duration-[450ms] group-hover:text-[#0B1F33]"
        style={{ transitionTimingFunction: EASE }}
      >
        {service.description}
      </p>
    </div>
  );
}
