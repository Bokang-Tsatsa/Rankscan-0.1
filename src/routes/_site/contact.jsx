import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/contact")({
  head: () =>
    pageHead({
      title: "Contact RankScan | Request a Growth Assessment",
      description:
        "Request a RankScan growth assessment. Tell us what you are trying to improve and we will establish where your digital performance stands today.",
      path: "/contact",
    }),
  component: Contact,
});

const next = [
  "We review your website, visibility and current measurement before replying.",
  "You receive a short written summary of what stands out, and what should be checked first.",
  "If the fit is right, we scope an assessment with clear timing and no obligation.",
];

function Contact() {
  return (
    <>
      <section className="border-b border-brand-line bg-white">
        <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                Contact
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="h1 mt-5 max-w-[18ch] text-balance">Let's understand your growth opportunities.</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lede mt-6 max-w-[54ch]">
                Tell us what you are trying to improve. The assessment begins with your website, your visibility and the
                way enquiries are currently measured, so the first reply is specific rather than generic.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-black"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp {site.phone}
                </a>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-line px-5 py-3 text-[13.5px] font-medium text-brand-ink transition-colors hover:border-brand-ink"
                >
                  <Phone className="h-4 w-4" />
                  Call RankScan
                </a>
              </div>
            </Reveal>
          </div>

          <Photo
            src={images.contactPhoto}
            alt="A professional taking a call at a bright desk beside a window"
            ratio="aspect-[4/3] lg:aspect-[4/3.2]"
            priority
          />
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div>
            <h2 className="h3">Request a Growth Assessment</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-brand-grey">
              Fields marked with an asterisk are required. Nothing is shared with third parties.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-brand-peach p-6">
              <p className="eyebrow text-brand-orangeText">Direct contact</p>
              <ul className="mt-4 space-y-4 text-[14px]">
                <li>
                  <p className="text-[11.5px] uppercase tracking-[0.12em] text-brand-grey">Telephone</p>
                  <a href={site.phoneHref} className="mt-1 block text-brand-ink transition-colors hover:text-brand-orangeText">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <p className="text-[11.5px] uppercase tracking-[0.12em] text-brand-grey">WhatsApp</p>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-brand-ink transition-colors hover:text-brand-orangeText"
                  >
                    {site.whatsappLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <p className="text-[11.5px] uppercase tracking-[0.12em] text-brand-grey">Website</p>
                  <a href={site.url} className="mt-1 block text-brand-ink transition-colors hover:text-brand-orangeText">
                    {site.domain}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-line p-6">
              <p className="eyebrow">What happens next</p>
              <ol className="mt-4 space-y-4">
                {next.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="mt-0.5 font-heading text-[11px] font-bold tracking-[0.1em] text-brand-orangeText">
                      0{index + 1}
                    </span>
                    <span className="text-[13.5px] leading-relaxed text-brand-ink/80">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-brand-surface p-6">
              <p className="text-[13px] leading-relaxed text-brand-grey">
                RankScan works with established businesses across professional services, financial services, hospitality,
                ecommerce, technology, property, healthcare, business to business, retail and education.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}