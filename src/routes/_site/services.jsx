import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import CtaButton from "@/components/site/CtaButton";
import CtaBand from "@/components/site/CtaBand";
import { images } from "@/content/images";
import { implementationProcess, services } from "@/content/services";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/services")({
  head: () =>
    pageHead({
      title: "Services | Growth strategy, visibility, conversion, acquisition, CRM and analytics",
      description:
        "Six connected capabilities: growth strategy and intelligence, search and digital visibility, website experience and conversion, demand generation, CRM and marketing automation, and analytics.",
      path: "/services",
    }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Six capabilities, delivered as one system."
        body="Each capability below can stand alone. The value comes from how they inform each other, which is why every engagement starts with analysis rather than with a channel decision."
        meta={["01 Growth strategy", "02 Visibility", "03 Conversion", "04 Acquisition", "05 CRM", "06 Analytics"]}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {services.map((service) => (
            <Link
              key={service.id}
              to="/services"
              hash={service.id}
              className="rounded-full border border-brand-line bg-white px-3.5 py-2 text-[12.5px] font-medium text-brand-ink transition-colors hover:border-brand-ink"
            >
              {service.n} {service.title.split(" and ")[0]}
            </Link>
          ))}
        </div>
      </PageHero>

      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`scroll-mt-28 border-b border-brand-line py-[50px] md:py-[75px] lg:py-[100px] ${
            index % 2 === 1 ? "bg-brand-surface" : "bg-white"
          }`}
        >
          <div className="shell">
            <div className={`grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 ${index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <div>
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-[12px] font-bold tracking-[0.14em] text-brand-orangeText">
                      Service {service.n}
                    </span>
                    <span aria-hidden="true" className="h-px w-10 bg-brand-line" />
                  </div>
                </Reveal>
                <Reveal delay={0.04}>
                  <h2 className="h2 mt-4 max-w-[20ch] text-balance">{service.title}</h2>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="lede mt-5 max-w-[52ch]">{service.intro}</p>
                </Reveal>

                <div className="mt-7 space-y-4 text-[15.5px] leading-relaxed text-brand-grey">
                  {service.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-9 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-brand-line bg-white p-5">
                    <p className="eyebrow">Why it matters</p>
                    <ul className="mt-4 space-y-2.5">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-brand-ink/80">
                          <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-brand-peach p-5">
                    <p className="eyebrow text-brand-orangeText">What you receive</p>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-brand-ink/80">
                          <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <CtaButton to="/contact" variant="ink">
                    Discuss this capability
                  </CtaButton>
                </div>
              </div>

              <Photo
                src={images[service.image]}
                alt={service.imageAlt}
                ratio="aspect-[4/3] lg:aspect-[4/4.2]"
                className="lg:sticky lg:top-28"
              />
            </div>
          </div>
        </section>
      ))}

      <section className="section bg-white">
        <div className="shell">
          <SectionHead
            eyebrow="Implementation"
            title="How the work is delivered."
            body="Every capability runs through the same four stage implementation cycle, whatever the scope."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {implementationProcess.map((step, index) => (
              <Reveal key={step.n} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-line p-6">
                  <span className="font-heading text-[11px] font-bold tracking-[0.14em] text-brand-orangeText">{step.n}</span>
                  <h3 className="mt-4 font-heading text-[19px] font-bold tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-grey">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-2xl bg-brand-surface p-6 md:p-8">
              <p className="eyebrow">An honest note on capability</p>
              <p className="mt-3 max-w-[78ch] text-[14.5px] leading-relaxed text-brand-ink/80">
                The analysis platform and the six capabilities described above are the operating model RankScan delivers
                today. Features that are planned, in development or dependent on a specific client platform are not
                presented as available. Where a requirement falls outside current capability, that is stated during the
                assessment rather than discovered during delivery.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="Not sure which capability comes first?"
        body="The assessment exists to answer that question. It establishes the starting position, identifies the constraint and sequences the work."
      />
    </>
  );
}