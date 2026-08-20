import Link from "next/link";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import PortfolioTile from "@/components/PortfolioTile";
import TestimonialCard from "@/components/TestimonialCard";
import LogoMarquee from "@/components/LogoMarquee";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";
import {
  featuredPortfolioSlugs,
  portfolioItems,
  services,
  siteConfig,
  testimonials,
} from "@/lib/site-config";

const featuredServices = services.filter((s) => s.featured);
const featuredPortfolio = featuredPortfolioSlugs
  .map((slug) => portfolioItems.find((p) => p.slug === slug))
  .filter((v): v is (typeof portfolioItems)[number] => Boolean(v));

export default function Home() {
  return (
    <>
      {/* Hero — cinematic, video-forward */}
      <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0B0D10]">
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="hero-video absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* Layered cinematic treatment — frames the footage instead of masking it */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(11,13,16,0.5)_0%,transparent_32%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,13,16,0.62)_0%,transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,13,16,0.4)_0%,transparent_40%)]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(130% 130% at 50% 50%, transparent 58%, rgba(11,13,16,0.32) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </div>

        <div className="relative z-10 w-full py-24 pl-[7vw] pr-6 sm:pl-[9vw] lg:w-[47vw] lg:max-w-[780px] lg:translate-y-[28px] lg:pl-[10vw] xl:pl-[11vw]">
          <p
            className="hero-eyebrow animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            Media &amp; Production Agency &mdash; {siteConfig.location}
          </p>
          <h1
            className="hero-heading font-display animate-fade-up mt-[30px] max-w-[760px] text-[#F4F2EE]"
            style={{ animationDelay: "120ms" }}
          >
            We turn brands<br className="hidden lg:block" /> into{" "}
            <em className="italic" style={{ color: "#8FA4C1" }}>
              films
            </em>{" "}
            worth<br className="hidden lg:block" /> watching.
          </h1>
          <p
            className="animate-fade-up mt-[26px] max-w-[520px] text-[15px] leading-[1.55]"
            style={{ animationDelay: "260ms", color: "rgba(244,242,238,0.68)" }}
          >
            {siteConfig.description}
          </p>
          <div
            className="animate-fade-up mt-[30px] flex flex-wrap gap-4"
            style={{ animationDelay: "400ms" }}
          >
            <Button
              href="/contact"
              variant="inverted"
              className="!bg-[#F4F2EE] !text-[#0B0D10] hover:!bg-[#e9e5dc] hover:-translate-y-0.5"
            >
              Get a Quote
            </Button>
            <Button
              href="/portfolio"
              variant="ghost"
              className="!border-[rgba(244,242,238,0.3)] !text-[#F4F2EE] hover:!border-[rgba(244,242,238,0.6)] hover:!bg-white/10"
            >
              View Our Work
            </Button>
          </div>
        </div>

        <div
          className="animate-fade-up absolute inset-x-0 bottom-8 z-10 hidden items-end justify-between px-[7vw] sm:flex sm:px-[9vw] lg:px-[10vw] xl:px-[11vw]"
          style={{ animationDelay: "520ms" }}
        >
          <div
            className="text-[11px] leading-[1.7] font-medium tracking-[0.2em] uppercase"
            style={{ color: "rgba(244,242,238,0.58)" }}
          >
            <p>Mangalore</p>
            <p>India</p>
          </div>
          <div
            className="flex flex-col items-end gap-2 text-[11px] font-medium tracking-[0.2em] uppercase"
            style={{ color: "rgba(244,242,238,0.58)" }}
          >
            <div className="flex items-center gap-4">
              <span>Reel 01</span>
              <span>01 / 05</span>
            </div>
            <span className="h-[1.5px] w-28 overflow-hidden rounded-full bg-[rgba(244,242,238,0.22)]">
              <span className="hero-progress-line block h-full w-full bg-[#8FA4C1]" />
            </span>
          </div>
        </div>
      </section>

      {/* Trusted by — quiet editorial marquee, directly under the hero */}
      <section className="border-t border-b bg-white py-6 !border-[rgba(11,31,51,0.08)]">
        <div className="mx-auto w-full max-w-[1280px] px-8 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#8FA4C1] uppercase">
            Trusted by
          </p>
        </div>
        <div className="mt-3">
          <LogoMarquee />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-[52px]">
        <div className="mx-auto w-full max-w-[1280px] px-8 lg:px-12">
          <Reveal>
            <Stats />
          </Reveal>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title="Strategy, storytelling, and execution — under one roof."
            />
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-base leading-relaxed text-ink-muted">
            <p>
              Arovea Media Works stands out by combining content strategy, creative
              direction, production, and execution in a single studio. We focus on
              creating purposeful content that doesn&rsquo;t just look good &mdash; it
              helps brands build visibility, connect with their audience, and grow.
            </p>
            <p>
              Founded in {siteConfig.founded} and based in Mangalore, we work with
              businesses, restaurants, hotels, institutions, and brands across India.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              More about Arovea
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border py-24">
        <div className="mx-auto w-full max-w-[1280px] px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8FA4C1] uppercase">
              What we do
            </p>
            <h2 className="font-display mt-4 text-[2.75rem] leading-[1.05] font-normal tracking-[-0.02em] text-balance text-[#0B1F33] sm:text-[3.5rem] lg:text-[4.25rem]">
              Services built around how brands grow today.
            </h2>
            <p className="mt-5 max-w-[520px] text-base leading-relaxed text-[#667085]">
              From a single product shoot to full-scale social content
              management — every service is built to work together.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {featuredServices.map((s, i) => (
              <Reveal key={s.slug} delay={Math.min(i, 4) * 80} className="h-full">
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold text-[#0B1F33] transition-colors duration-300 ease-out !border-[rgba(11,31,51,0.25)] hover:!border-[#0B1F33]"
            >
              View all services
              <span
                aria-hidden="true"
                className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="py-24">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Selected work"
              title="A few brands we've told stories for."
            />
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              View full portfolio
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPortfolio.map((item, i) => (
              <Reveal
                key={item.slug}
                delay={Math.min(i, 4) * 80}
                className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <PortfolioTile
                  item={item}
                  className={i === 0 ? "sm:aspect-[16/10] lg:aspect-[4/5]" : ""}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-border py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="In their words"
              title="What clients say about working with us"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name + t.quote.slice(0, 10)} delay={i * 80} className="h-full">
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
