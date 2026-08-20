import { stats } from "@/lib/site-config";

export default function Stats() {
  return (
    <div className="grid grid-cols-2 sm:flex sm:items-stretch">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`group cursor-default sm:flex sm:flex-1 sm:items-center ${
            i >= 2 ? "mt-8 border-t border-[rgba(11,31,51,0.12)] pt-6 sm:mt-0 sm:border-0 sm:pt-0" : ""
          }`}
        >
          {i > 0 && (
            <span
              aria-hidden="true"
              className="mx-8 hidden h-[68px] w-px shrink-0 self-center bg-[rgba(11,31,51,0.12)] transition-colors duration-[250ms] ease-out group-hover:bg-[rgba(11,31,51,0.32)] sm:block"
            />
          )}
          <div>
            <p className="font-display leading-none font-normal text-[#0B1F33] transition-transform duration-[250ms] ease-out group-hover:-translate-y-0.5 text-[2.5rem] sm:text-[3rem]">
              {s.value}
            </p>
            <p className="mt-2 text-[10px] font-medium tracking-[0.2em] text-[#667085] uppercase opacity-80 transition-opacity duration-[250ms] ease-out group-hover:opacity-100 sm:text-[11px]">
              {s.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
