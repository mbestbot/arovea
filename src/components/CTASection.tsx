import Button from "./Button";
import Reveal from "./Reveal";
import { whatsappLink } from "@/lib/site-config";

export default function CTASection() {
  return (
    <section className="border-t border-border py-28">
      <Reveal className="container-x flex flex-col items-center gap-6 text-center">
        <p className="eyebrow">Let&rsquo;s make something worth watching</p>
        <h2 className="font-display text-balance max-w-2xl text-3xl leading-[1.15] text-ink sm:text-[2.6rem]">
          Tell us about your brand, your timeline, and your goals, and we&rsquo;ll take it from there.
        </h2>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <Button href="/contact">Get a Quote</Button>
          <Button
            href={whatsappLink("Hi Arovea Media Works, I'd like to enquire about a project.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            className="!text-ink"
          >
            Chat on WhatsApp
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
