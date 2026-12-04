import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";

const reviews = [0, 1, 2, 3, 4];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  const move = (direction) => setIndex((current) => (current + direction + reviews.length) % reviews.length);

  return (
    <section className="section bg-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="Client perspective" title="Reviews are published only when they are real." />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-brand-grey">
                RankScan does not publish invented quotations, names or photographs. As approved client reviews are
                received, they will appear here in place of the reserved cards.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-line text-brand-ink transition-colors hover:border-brand-ink"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-line text-brand-ink transition-colors hover:border-brand-ink"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="ml-3 text-[12.5px] tabular-nums text-brand-grey">
                  {String(index + 1).padStart(2, "0")} / 05
                </span>
              </div>
            </Reveal>
          </div>

          <div className="relative h-[300px] sm:h-[280px]">
            {reviews.map((item) => {
              const offset = (item - index + reviews.length) % reviews.length;
              if (offset > 2) return null;
              return (
                <motion.div
                  key={item}
                  className="absolute inset-x-0 top-0"
                  animate={
                    reduce
                      ? { opacity: offset === 0 ? 1 : 0 }
                      : {
                          y: offset * 18,
                          scale: 1 - offset * 0.035,
                          opacity: offset === 0 ? 1 : 0.55 - offset * 0.15,
                          zIndex: 10 - offset,
                        }
                  }
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "top center" }}
                  aria-hidden={offset !== 0}
                >
                  <div className="rounded-2xl border border-brand-line bg-white p-7 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.25)] md:p-9">
                    <span aria-hidden="true" className="font-heading text-[46px] leading-none text-brand-orangeText">
                      &ldquo;
                    </span>
                    <p className="mt-2 font-heading text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-[-0.025em] text-brand-ink">
                      Client review coming soon.
                    </p>
                    <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-brand-grey">
                      This position is reserved for an approved client review. Verified quotations, names and
                      photographs will be added with the client's written permission.
                    </p>
                    <div className="mt-7 flex items-center gap-3 border-t border-brand-line pt-5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-peach font-heading text-[11px] font-bold text-brand-orangeText">
                        RS
                      </span>
                      <span className="text-[12.5px] text-brand-grey">Reserved for a verified client review</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          <div className="mt-8 flex gap-1.5 lg:mt-0">
            {reviews.map((item) => (
              <motion.button
                key={item}
                type="button"
                onClick={() => setIndex(item)}
                aria-label={`Show review ${item + 1}`}
                className={`tap-bar h-1 flex-1 rounded-full transition-colors ${item === index ? "bg-brand-orange" : "bg-brand-line"}`}
              />
            ))}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
}