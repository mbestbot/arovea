import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { services, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Services | ${siteConfig.name}`,
  description:
    "Photography, videography, corporate shoots, product photography, event coverage, brand shoots, social media management, advertising and design — from Arovea Media Works.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-dark pt-40 pb-24">
        <div className="container-x">
          <p className="eyebrow text-white/70">Services</p>
          <h1 className="font-display text-balance mt-4 max-w-2xl text-4xl text-white sm:text-5xl">
            Everything a brand needs to look and sound like itself.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            Pricing is tailored to each project &mdash; get in touch for a quote
            based on scope, timeline, and deliverables.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Full capability list"
              title="Ten services, one production pipeline."
              description="Mix and match across a single shoot or an ongoing retainer."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={Math.min(i, 5) * 70} className="h-full">
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
