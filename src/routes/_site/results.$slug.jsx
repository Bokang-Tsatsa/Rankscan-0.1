import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { images } from "@/content/images";
import { caseStudies } from "@/content/caseStudies";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/results/$slug")({
  head: ({ params }) => {
    const slug = params?.slug || "";
    const study = caseStudies.find((item) => item.slug === slug);
    return pageHead({
      title: `${study ? study.title : "Case study"} | RankScan`,
      description: study ? study.summary : "A reserved RankScan case study slot.",
      path: `/results/${slug}`,
    });
  },
  component: CaseStudy,
});

const fields = [
  { key: "industry", label: "Industry" },
  { key: "period", label: "Implementation period" },
];

function CaseStudy() {
  const { slug } = Route.useParams();
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return (
      <div className="shell py-24">
        <h1 className="h2">This case study is not available.</h1>
        <p className="lede mt-4">It may not have been published yet.</p>
        <Link to="/results" className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-brand-orangeText">
          <ArrowLeft className="h-4 w-4" /> Back to results
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="border-b border-brand-line bg-white">
        <div className="shell py-10 md:py-14">
          <Link to="/results" className="inline-flex items-center gap-2 text-[12.5px] font-medium text-brand-grey transition-colors hover:text-brand-ink">
            <ArrowLeft className="h-3.5 w-3.5" /> All results
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-brand-peach px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-orangeText">
              {study.status}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-grey">{study.industry}</span>
          </div>
          <h1 className="h1 mt-5 max-w-[24ch] text-balance">{study.title}</h1>
          <p className="lede mt-6 max-w-[62ch]">{study.summary}</p>
        </div>
      </section>

      <section className="bg-white pb-4">
        <div className="shell">
          <Photo src={images[study.image]} alt={study.imageAlt} ratio="aspect-[16/9]" priority />
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <div>
            <div className="rounded-2xl border border-brand-line p-6">
              <p className="eyebrow">Case detail</p>
              <dl className="mt-4 space-y-4">
                {fields.map((field) => (
                  <div key={field.key}>
                    <dt className="text-[11.5px] uppercase tracking-[0.12em] text-brand-grey">{field.label}</dt>
                    <dd className="mt-1 text-[14px] text-brand-ink">{study[field.key]}</dd>
                  </div>
                ))}
                <div>
                  <dt className="text-[11.5px] uppercase tracking-[0.12em] text-brand-grey">Status</dt>
                  <dd className="mt-1 text-[14px] text-brand-ink">{study.status}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="space-y-10">
            <Reveal>
              <div>
                <h2 className="h3">Business challenge</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-brand-grey">{study.challenge}</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div>
                <h2 className="h3">Starting position</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-brand-grey">{study.starting}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <h2 className="h3">Work completed</h2>
                <ul className="mt-3 space-y-2.5">
                  {study.work.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-brand-ink/85">
                      <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div>
                <h2 className="h3">Measurement methodology</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-brand-grey">{study.method}</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-2xl bg-brand-peach p-6">
                <h2 className="h3">Outcome</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-ink/80">{study.outcome}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Similar project?"
        title="Start with the assessment, not the proposal."
        body="The assessment establishes where your business stands today and what the first set of improvements should be."
      />
    </>
  );
}