import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import CtaBand from "@/components/site/CtaBand";
import { images } from "@/content/images";
import { caseStudies } from "@/content/caseStudies";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/results/")({
  head: () =>
    pageHead({
      title: "Results | RankScan case studies and current engagements",
      description:
        "Case studies across professional services, roofing and construction, accommodation, retail, logistics and industrial services, with the work completed, the measurement method and the current status.",
      path: "/results",
    }),
  component: Results,
});

const evidence = [
  "Client name and industry, with written permission",
  "The business challenge and the starting position",
  "The work completed, with the implementation period",
  "The measurement methodology used",
  "The verified outcome, stated in the client's own terms",
];

function Results() {
  return (
    <>
      <PageHero
        eyebrow="Results"
        title="Results should be visible, measurable and explainable."
        body="Delivered engagements and work currently in progress, each with the challenge, the work completed and the measurement method. Detailed figures are published only with client approval."
        image="resultsHero"
        imageAlt="A modern boardroom with a long timber table and a window overlooking a city skyline"
        meta={["Delivered and in progress", "Methodology included", "No estimated figures"]}
      />

      <section className="section bg-white">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.slug} delay={index * 0.07} className={index === 0 ? "md:col-span-2" : ""}>
                <Link
                  to="/results/$slug"
                  params={{ slug: study.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white transition-colors hover:border-brand-ink/30"
                >
                  <div className="relative">
                    <Photo
                      src={images[study.image]}
                      alt={study.imageAlt}
                      ratio={index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                      rounded="rounded-none"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-ink backdrop-blur">
                      {study.status}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-grey">{study.industry}</p>
                      <h2 className={`mt-3 font-heading font-bold tracking-[-0.025em] ${index === 0 ? "text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.12]" : "text-[19px] leading-[1.2]"}`}>
                        {study.title}
                      </h2>
                      <p className="mt-3 text-[14px] leading-relaxed text-brand-grey">{study.summary}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-ink transition-colors group-hover:text-brand-orangeText">
                      View the case
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      <section className="section bg-brand-surface">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHead
            eyebrow="What a verified case contains"
            title="The structure every published case will follow."
            body="No case is published with a headline number and nothing behind it. Each one carries the evidence required to judge whether the result is relevant to your business."
          />
          <ol className="divide-y divide-brand-line border-y border-brand-line">
            {evidence.map((item, index) => (
              <Reveal as="li" key={item} delay={index * 0.05}>
                <div className="flex items-baseline gap-4 py-4">
                  <span className="font-heading text-[11px] font-bold tracking-[0.12em] text-brand-orangeText">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-relaxed text-brand-ink/85">{item}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        eyebrow="Your project"
        title="The next published case could be yours."
        body="A growth assessment establishes the starting position and the plan. Results follow from the work, not from the proposal."
      />
    </>
  );
}