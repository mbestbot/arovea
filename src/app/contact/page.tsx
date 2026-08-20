import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.name}`,
  description: "Get a quote from Arovea Media Works — Mangalore's media and production studio.",
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-dark pt-40 pb-24">
        <div className="container-x">
          <p className="eyebrow text-white/70">Contact</p>
          <h1 className="font-display text-balance mt-4 max-w-2xl text-4xl text-white sm:text-5xl">
            Let&rsquo;s talk about your next project.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            Fill in a few details and we&rsquo;ll get back to you on WhatsApp or email.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card card-static p-6 sm:p-10">
            <ContactForm />
          </Reveal>

          <Reveal delay={120} className="space-y-10">
            <div>
              <p className="eyebrow">Reach us directly</p>
              <ul className="mt-4 space-y-4 text-sm">
                <li>
                  <p className="text-ink-muted">Phone</p>
                  <a href={siteConfig.phoneHref} className="text-ink hover:text-accent">
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <p className="text-ink-muted">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-ink hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <p className="text-ink-muted">Studio</p>
                  <p className="text-ink">{siteConfig.location}</p>
                </li>
                <li>
                  <p className="text-ink-muted">WhatsApp</p>
                  <a
                    href={whatsappLink("Hi Arovea Media Works, I'd like to enquire about a project.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    Chat with us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow">Follow along</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Studio location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  siteConfig.location
                )}&z=12&output=embed`}
                className="h-56 w-full grayscale"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
