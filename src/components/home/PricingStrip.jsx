import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { packages } from "@/content/pricing";

export default function PricingStrip() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Pricing"
            title="Three packages. One connected method."
            body="Each package runs the same five stage system. What changes is how many markets you cover, how much implementation is included and how deep the measurement goes."
          />
          <Link
            to="/pricing"
            className="tap inline-flex w-fit items-center gap-1.5 border-b border-brand-ink/20 pb-0.5 text-[13.5px] font-medium text-brand-ink transition-colors hover:border-brand-orange hover:text-brand-orangeText"
          >
            Full package detail
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 0.06}>
              <Link
                to="/pricing"
                hash={pkg.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-brand-line bg-white p-6 transition-colors hover:border-brand-ink/30"
              >
                <div>
                  <p className="eyebrow">{pkg.tag}</p>
                  <h3 className="mt-3 font-heading text-[20px] font-bold tracking-[-0.02em]">{pkg.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-heading text-[28px] font-bold tracking-[-0.03em]">{pkg.price}</span>
                    <span className="text-[13px] text-brand-grey">{pkg.period}</span>
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-brand-grey">{pkg.positioning}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-ink transition-colors group-hover:text-brand-orangeText">
                  View the package
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}