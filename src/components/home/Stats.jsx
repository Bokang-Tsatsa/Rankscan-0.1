import Counter from "@/components/site/Counter";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { stats } from "@/content/site";

const tones = ["bg-brand-orange text-brand-ink", "bg-brand-peach text-brand-ink", "bg-brand-peach text-brand-ink", "bg-brand-orange text-brand-ink"];

export default function Stats() {
  return (
    <section className="section bg-brand-surface">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="How the system is structured"
            title="Numbers we can stand behind."
            className="max-w-[620px]"
          />
          <Reveal delay={0.1}>
            <p className="max-w-[38ch] text-[14px] leading-relaxed text-brand-grey md:text-right">
              These figures describe how the RankScan system is built. They are methodology counts, not performance
              claims. Client results are published only with client approval.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06}>
              <div className={`flex h-full flex-col justify-between rounded-2xl p-6 md:p-7 ${tones[index % tones.length]}`}>
                <div className="flex items-start justify-between">
                  <Counter
                    value={stat.value}
                    pad={2}
                    className="font-heading text-[clamp(3rem,5vw,4.4rem)] font-bold leading-[0.9] tracking-[-0.05em]"
                  />
                  <span className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] opacity-60">{stat.tag}</span>
                </div>
                <div className="mt-8">
                  <p className="text-[15px] font-medium leading-snug">{stat.label}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed opacity-75">{stat.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}