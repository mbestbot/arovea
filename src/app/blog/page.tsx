import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Blog | ${siteConfig.name}`,
  description: "Notes on brand storytelling, production, and media from Arovea Media Works.",
};

// Placeholder layout — connect to a CMS or replace with real posts.
const placeholderPosts = [
  {
    title: "Behind the scenes of a brand film shoot",
    excerpt:
      "A look at how we go from brief to final cut — planning, production, and post.",
  },
  {
    title: "What makes a product photo actually convert",
    excerpt: "Lighting, composition, and context — the details that move product shots from decent to on-brand.",
  },
  {
    title: "Building a social content calendar that doesn't burn out your team",
    excerpt: "Our approach to planning reels and social content a month at a time.",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="hero-dark pt-40 pb-24">
        <div className="container-x">
          <p className="eyebrow text-white/70">Journal</p>
          <h1 className="font-display text-balance mt-4 max-w-2xl text-4xl text-white sm:text-5xl">
            Notes on brands, film, and content.
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Coming soon"
              title="We're writing our first stories."
              description="This section is ready to publish — sample layout shown below."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {placeholderPosts.map((post, i) => (
              <Reveal key={post.title} delay={i * 80} className="h-full">
                <article className="card group flex h-full flex-col p-7">
                  <div className="aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-surface-muted to-[#dfe4ec] transition-transform duration-500 group-hover:scale-[1.02]" />
                  <h3 className="font-display mt-5 text-lg leading-snug text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
