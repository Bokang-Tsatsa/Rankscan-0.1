import { Minus } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { exclusions } from "@/content/pricing";

export default function Exclusions() {
  return (
    <section className="section border-b border-brand-line bg-white">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <div>
            <p className="eyebrow">Not included</p>
            <h2 className="h2 mt-4 max-w-[20ch] text-balance">Scoped separately, never absorbed.</h2>
            <p className="lede mt-5 max-w-[44ch]">
              Each package covers a defined amount of work. Everything below is quoted on its own, so a monthly
              engagement is never stretched across work it was not priced for.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="divide-y divide-brand-line border-y border-brand-line">
            {exclusions.map((item) => (
              <li key={item.title} className="flex items-start gap-3 py-4">
                <Minus className="mt-0.5 h-4 w-4 shrink-0 text-brand-grey" strokeWidth={2.5} aria-hidden="true" />
                <p className="text-[14.5px] leading-relaxed text-brand-ink/85">
                  <strong className="font-bold text-brand-ink">{item.title}</strong>
                  <span className="text-brand-grey">. {item.detail}</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}