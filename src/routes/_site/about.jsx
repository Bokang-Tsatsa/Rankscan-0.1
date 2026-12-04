import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import CtaBand from "@/components/site/CtaBand";
import { images } from "@/content/images";
import { industries, stages } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: () =>
    pageHead({
      title: "About RankScan | A software powered digital growth company",
      description:
        "RankScan combines proprietary analysis, strategic thinking and practical implementation to help established businesses understand their digital performance and what should happen next.",
      path: "/about",
    }),
  component: About,
});

const team = [
  { role: "Strategy and growth", note: "Profile to be added. RankScan does not publish invented team identities." },
  { role: "Search and visibility", note: "Profile to be added once the team member has approved their details." },
  { role: "Website and conversion", note: "Profile to be added once the team member has approved their details." },
  { role: "Analytics and measurement", note: "Profile to be added once the team member has approved their details." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About RankScan"
        title="Digital growth needs more than disconnected marketing activity."
        body="RankScan is a software powered digital growth and optimisation company. We combine proprietary analysis, strategic thinking and practical implementation to help businesses understand what is happening across their digital presence and what should happen next."
        image="aboutHero"
        imageAlt="A contemporary glass and concrete office building facade at golden hour"
        meta={["Software powered analysis", "Implementation by people", "Measurement built in"]}
      />

      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHead eyebrow="Positioning" title="Technology for evidence. People for judgement." />
          <div className="space-y-5 text-[16.5px] leading-relaxed text-brand-grey">
            <Reveal>
              <p>
                RankScan is not a conventional search agency and it is not limited to one industry. The work covers the
                full digital presence: how a business is found, what happens when someone arrives, how enquiries are
                handled and what the business can prove about the result.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                Analysis software shortens the time spent gathering evidence. It reviews a website, its technical
                foundations, its search coverage and its performance signals, then structures what it finds so
                priorities can be set on commercial grounds. Judgement about what matters still comes from people who
                understand the business and its market.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                That combination is the point. Software without implementation produces reports. Implementation without
                analysis produces activity. RankScan exists to hold both together in one operating system.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-brand-peach">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Photo
            src={images.aboutTeam}
            alt="Colleagues working through a problem together around a laptop in a sunlit studio"
            ratio="aspect-[4/3]"
          />
          <div>
            <SectionHead eyebrow="Why RankScan exists" title="Most digital spend is not wasted. It is unconnected." />
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-brand-grey">
              <p>
                A website is built by one supplier, campaigns are run by another, reporting comes from a third, and the
                CRM belongs to whoever set it up years ago. Each is measured on its own terms. Nobody is accountable for
                the path from first impression to signed agreement.
              </p>
              <p>
                The result is a business that can describe its activity in detail and cannot explain its growth. RankScan
                was built to close that gap with one sequence, one set of priorities and one measurement framework.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <SectionHead
            eyebrow="The operating system"
            title="Five stages, run in sequence."
            body="Every engagement follows the same structure. The scope changes, the sequence does not."
          />
          <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {stages.map((stage, index) => (
              <Reveal key={stage.n} delay={index * 0.05}>
                <div className="border-t border-brand-line pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading text-[11px] font-bold tracking-[0.12em] text-brand-orangeText">{stage.n}</span>
                    <h3 className="font-heading text-[19px] font-bold tracking-[-0.02em]">{stage.title}</h3>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-brand-grey">{stage.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <div className="flex h-full flex-col justify-center rounded-2xl bg-brand-surface p-6">
                <p className="text-[14.5px] leading-relaxed text-brand-ink">
                  Each stage produces something the next stage depends on, which is why the sequence is not optional.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-brand-line bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="Implementation" title="Work delivered, not recommended." />
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-brand-grey">
              <p>
                Implementation is where most digital plans stall. Recommendations are produced, the business agrees with
                them, and then capacity runs out. RankScan delivers the work directly or alongside an existing team,
                depending on what the business already has.
              </p>
              <p>
                Work is released in controlled stages so the site stays live, campaigns keep running and measurement
                remains intact. Where a change is structural, the sequence accounts for the temporary cost of making it.
              </p>
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Measurement" title="Evidence before opinion." />
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-brand-grey">
              <p>
                Every engagement records a baseline before changes begin. Reporting then compares performance against that
                baseline across four perspectives: visibility, engagement, enquiries and commercial contribution.
              </p>
              <p>
                Where the evidence is incomplete, it is described as incomplete. RankScan does not publish performance
                figures, client names or reviews without approval, and does not present estimates as measured results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-brand-surface">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHead eyebrow="Who we work with" title="Established businesses with something to improve." />
            <div>
              <p className="text-[15.5px] leading-relaxed text-brand-grey">
                RankScan works with businesses that already have a digital presence, a commercial objective and the
                capacity to act. The system is industry independent, and the categories below describe the types of
                businesses it is built for rather than a client list.
              </p>
              <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {industries.map((industry) => (
                  <li key={industry.name} className="flex items-start gap-2.5 text-[14.5px] text-brand-ink/80">
                    <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                    {industry.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="h3">Team profiles</h2>
              <p className="max-w-[46ch] text-[13px] leading-relaxed text-brand-grey">
                RankScan does not invent founders, qualifications or biographies. These slots are reserved until team
                members approve their own details.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <Reveal key={member.role} delay={index * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-dashed border-brand-line bg-white p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-peach font-heading text-[12px] font-bold text-brand-orangeText">
                      RS
                    </div>
                    <h3 className="mt-4 text-[15px] font-medium text-brand-ink">{member.role}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-brand-grey">{member.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start here"
        title="A growth assessment establishes the starting position."
        body="It covers the website, visibility, acquisition and measurement, and sets out what should happen first. No obligation and no invented benchmarks."
      />
    </>
  );
}