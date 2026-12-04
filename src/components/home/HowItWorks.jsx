import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { stages } from "@/content/site";

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section className="section bg-brand-ink text-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHead
              eyebrow="How RankScan works"
              title="Five stages. One sequence."
              className="[&_.eyebrow]:text-white/50 [&_.h2]:text-white"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[42ch] text-[15.5px] leading-relaxed text-white/65">
                Each stage produces something the next stage depends on. Select a stage to see what happens inside it.
              </p>
            </Reveal>

            <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {stages.map((item, index) => (
                <li key={item.n}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={active === index}
                    className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`font-heading text-[11px] font-bold tracking-[0.12em] ${active === index ? "text-brand-orange" : "text-white/40"}`}>
                        {item.n}
                      </span>
                      <span className={`font-heading text-[19px] font-bold tracking-[-0.02em] transition-colors ${active === index ? "text-white" : "text-white/55 group-hover:text-white/80"}`}>
                        {item.title}
                      </span>
                    </span>
                    <span className={`h-1.5 w-1.5 rounded-full transition-colors ${active === index ? "bg-brand-orange" : "bg-white/20"}`} />
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.n}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-orange">
                    Stage {stage.n}
                  </p>
                  <h3 className="mt-4 font-heading text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">{stage.detail}</p>

                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                    What this stage produces
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {stage.outputs.map((output) => (
                      <li key={output} className="flex items-start gap-3 text-[14.5px] text-white/80">
                        <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                        {output}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-1.5">
              {stages.map((item, index) => (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show stage ${item.n} ${item.title}`}
                  className={`tap-bar h-1 rounded-full transition-colors ${active === index ? "bg-brand-orange" : "bg-white/15 hover:bg-white/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}