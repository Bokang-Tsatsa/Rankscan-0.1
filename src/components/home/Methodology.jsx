import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { stages } from "@/content/site";

export default function Methodology() {
  return (
    <section className="section border-t border-brand-line bg-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHead
            eyebrow="The method"
            title="Growth should never be guesswork."
          />
          <div>
            <Reveal>
              <p className="lede">
                Most businesses are not short of marketing activity. They are short of a reliable answer to three
                questions: what is actually happening, what should happen next, and whether it worked.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 text-[16px] leading-relaxed text-brand-grey">
                When the website, campaigns, enquiries and commercial reporting sit in separate silos, each supplier
                optimises their own numbers. Activity increases, cost increases, and the commercial picture becomes
                harder to explain rather than easier.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-[16px] leading-relaxed text-brand-grey">
                RankScan runs a single system across all of it, so every decision is traceable to evidence and every
                improvement can be measured against the position it started from.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative mt-14 lg:mt-20">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[26px] hidden h-px bg-brand-line lg:block" />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {stages.map((stage, index) => (
              <Reveal as="li" key={stage.n} delay={index * 0.07} className="relative">
                <div className="flex items-center gap-3 lg:block">
                  <span className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-brand-line bg-white font-heading text-[13px] font-bold tracking-[0.04em] text-brand-orangeText">
                    {stage.n}
                  </span>
                  <h3 className="mt-0 font-heading text-[19px] font-bold tracking-[-0.02em] lg:mt-6">{stage.title}</h3>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-brand-grey lg:pr-4">{stage.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}