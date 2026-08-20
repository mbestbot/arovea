import type { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Portfolio | ${siteConfig.name}`,
  description:
    "Selected corporate, product, event, brand film, and social content work from Arovea Media Works.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="hero-dark pt-40 pb-24">
        <div className="container-x">
          <p className="eyebrow text-white/70">Portfolio</p>
          <h1 className="font-display text-balance mt-4 max-w-2xl text-4xl text-white sm:text-5xl">
            Our work, by category.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            A selection of commercial projects across corporate, product, event,
            and brand content.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <PortfolioGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
