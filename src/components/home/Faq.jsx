import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { faqs } from "@/content/site";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section border-t border-brand-line bg-white">
      <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <SectionHead eyebrow="Questions" title="Straight answers." />

        <div className="border-t border-brand-line">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.q} delay={Math.min(index, 4) * 0.03}>
                <div className="border-b border-brand-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    >
                      <span className={`text-[15.5px] font-medium leading-snug transition-colors md:text-[16.5px] ${isOpen ? "text-brand-ink" : "text-brand-ink/80"}`}>
                        {item.q}
                      </span>
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen ? "rotate-45 border-brand-orange bg-brand-orange text-white" : "border-brand-line text-brand-ink"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[68ch] pb-6 pr-10 text-[14.5px] leading-relaxed text-brand-grey">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}