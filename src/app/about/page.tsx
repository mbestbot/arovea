import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About | ${siteConfig.name}`,
  description: siteConfig.description,
};

const values = [
  {
    title: "Strategy first",
    body: "Every shoot starts with a clear brief — who it's for, where it lives, and what it needs to do for the brand.",
  },
  {
    title: "Craft over noise",
    body: "We'd rather deliver five pieces that perform than fifty that don't. Quality is the whole business model.",
  },
  {
    title: "One studio, full pipeline",
    body: "Strategy, production, and execution live under one roof, so nothing gets lost in handoffs.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-dark pt-40 pb-28">
        <div className="container-x">
          <p className="eyebrow text-white/70">About Arovea</p>
          <h1 className="font-display text-balance mt-4 max-w-3xl text-4xl text-white sm:text-5xl">
            A media studio built for brands that want to be seen &mdash; and remembered.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <section className="border-b border-border py-14">
        <div className="container-x">
          <Reveal>
            <Stats />
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our story" title="Founded on a simple idea." />
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-base leading-relaxed text-ink-muted">
            <p>
              Arovea Media Works was founded in {siteConfig.founded} in Mangalore,
              built around a simple idea: brands don&rsquo;t just need content, they
              need content strategy, direction, and execution to move together.
            </p>
            <p>
              That&rsquo;s why we combine content strategy and creative planning with
              video production, photography, branding, and digital marketing &mdash;
              rather than treating each as a separate vendor relationship. From
              corporate shoots and product photography to full brand films and
              social content, one team carries the idea from brief to final cut.
            </p>
            <p>
              We&rsquo;re based in Mangalore and work with businesses, restaurants,
              hotels, colleges, creators, and events &mdash; delivering across India
              for brands who want their content to actually do something.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="What guides every project"
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="h-full">
                <div className="card h-full p-8">
                  <h3 className="font-display text-xl text-ink">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
