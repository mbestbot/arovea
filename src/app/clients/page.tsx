import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ClientLogos from "@/components/ClientLogos";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Clients | ${siteConfig.name}`,
  description: "Brands and clients who have worked with Arovea Media Works.",
};

export default function ClientsPage() {
  return (
    <>
      <section className="hero-dark pt-40 pb-24">
        <div className="container-x">
          <p className="eyebrow text-white/70">Clients</p>
          <h1 className="font-display text-balance mt-4 max-w-2xl text-4xl text-white sm:text-5xl">
            Brands that trust us with their story.
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Who we work with" title="A growing list of clients" />
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <ClientLogos />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
