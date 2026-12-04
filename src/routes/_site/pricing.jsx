import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import PackageBlock from "@/components/pricing/PackageBlock";
import ComparisonTable from "@/components/pricing/ComparisonTable";
import Exclusions from "@/components/pricing/Exclusions";
import CtaBand from "@/components/site/CtaBand";
import { packages } from "@/content/pricing";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/pricing")({
  head: () =>
    pageHead({
      title: "Pricing and packages | RankScan digital growth engagements",
      description:
        "Three RankScan packages: Growth from R3 000 per month, Market Expansion at R4 500 per month and Market Leader from R6 500 per month. Full scope, deliverables and comparison.",
      path: "/pricing",
    }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Three packages. One connected method."
        body="Each package runs the same five stage system: analyse, identify, implement, measure and improve. What changes is how many markets you cover, how much implementation capacity is included and how deep the measurement goes."
        meta={["Growth R3 000", "Market Expansion R4 500", "Market Leader R6 500+"]}
      />

      {packages.map((pkg, index) => (
        <PackageBlock key={pkg.id} pkg={pkg} index={index} />
      ))}

      <section className="section bg-brand-surface">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Package comparison</p>
                <h2 className="h2 mt-4 max-w-[22ch] text-balance">Every package, on the same measures.</h2>
              </div>
              <p className="max-w-[38ch] text-[14px] leading-relaxed text-brand-grey">
                All amounts are in South African rand and billed monthly. Scope is confirmed in writing before any work
                begins.
              </p>
            </div>
            <div className="mt-10 min-w-0 max-w-full rounded-2xl border border-brand-line bg-white p-5 md:p-7">
              <ComparisonTable />
            </div>
          </Reveal>
        </div>
      </section>

      <Exclusions />

      <CtaBand
        eyebrow="Not sure which fits?"
        title="Start with the assessment, then choose the package."
        body="The growth assessment establishes where the business stands today. The package is chosen once the scope is clear, not before."
      />
    </>
  );
}