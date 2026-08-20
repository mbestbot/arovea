import { clientLogos } from "@/lib/site-config";

export default function LogoMarquee() {
  const loop = [...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <div
      className="overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="marquee-track flex w-max items-center gap-16 lg:gap-20">
        {loop.map((name, i) => (
          <span
            key={name + i}
            className="font-display shrink-0 text-lg font-normal text-[rgba(11,31,51,0.48)] transition-colors duration-[250ms] hover:text-[rgba(11,31,51,0.9)] sm:text-xl"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
