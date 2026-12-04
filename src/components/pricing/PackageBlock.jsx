import { Check } from "lucide-react";
import Reveal from "@/components/site/Reveal";

function ServiceList({ label, items }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <ul className="mt-4 divide-y divide-brand-line border-y border-brand-line">
        {items.map((item) => (
          <li key={item.service} className="flex items-start gap-3 py-3">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orangeText" strokeWidth={2.5} aria-hidden="true" />
            <p className="text-[14px] leading-relaxed text-brand-ink/85">
              <strong className="font-bold text-brand-ink">{item.service}</strong>
              <span className="text-brand-grey">. {item.detail}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PackageBlock({ pkg, index }) {
  const surface = index % 2 === 0 ? "bg-white" : "bg-brand-peach";

  return (
    <section id={pkg.id} className={`scroll-mt-24 border-b border-brand-line ${surface}`}>
      <div className="shell grid gap-10 py-[56px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-[90px]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-heading text-[11px] font-bold tracking-[0.16em] text-brand-orangeText">
                {pkg.number}
              </span>
              <span className="rounded-full border border-brand-line bg-white px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-brand-grey">
                {pkg.tag}
              </span>
            </div>
            <h2 className="mt-4 font-heading text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              {pkg.name}
            </h2>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-heading text-[clamp(2.2rem,4vw,3rem)] font-bold tracking-[-0.03em]">{pkg.price}</span>
              <span className="text-[14px] text-brand-grey">{pkg.period}</span>
            </p>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-brand-ink/85">{pkg.positioning}</p>
            {pkg.intro && <p className="mt-3 max-w-[36ch] text-[14px] leading-relaxed text-brand-grey">{pkg.intro}</p>}
          </div>
        </Reveal>

        <div className="space-y-8">
          {pkg.includes?.length > 0 && <ServiceList label={pkg.includesLabel} items={pkg.includes} />}
          {pkg.extras?.length > 0 && <ServiceList label={pkg.extrasLabel} items={pkg.extras} />}

          {pkg.rhythm && (
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-brand-line bg-white p-6">
                <p className="eyebrow">{pkg.rhythm.title}</p>
                <ol className="mt-4 space-y-2.5">
                  {pkg.rhythm.items.map((item) => (
                    <li key={item} className="text-[14px] leading-relaxed text-brand-ink/85">
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          )}

          {pkg.example && (
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-brand-line bg-white p-6">
                <p className="eyebrow">{pkg.example.title}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-brand-ink/85">{pkg.example.intro}</p>
                <ol className="mt-4 space-y-2">
                  {pkg.example.steps.map((step, stepIndex) => (
                    <li key={step} className="flex gap-3 text-[14px] leading-relaxed text-brand-ink/85">
                      <span className="font-heading text-[11px] font-bold tracking-[0.1em] text-brand-orangeText">
                        {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-brand-ink p-6 text-white">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/50">The outcome</p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85">{pkg.outcome}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}