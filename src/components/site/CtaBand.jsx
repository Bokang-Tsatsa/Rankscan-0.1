import CtaButton from "@/components/site/CtaButton";
import DotGrid from "@/components/site/DotGrid";
import Reveal from "@/components/site/Reveal";

export default function CtaBand({
  eyebrow = "Next step",
  title = "Understand where you stand. Decide where to go next.",
  body = "A growth assessment establishes your starting position across visibility, website experience, acquisition and measurement, then sets out what should happen first.",
  dark = false,
}) {
  return (
    <section className={dark ? "bg-brand-ink text-white" : "bg-brand-peach"}>
      <div className="shell relative overflow-hidden py-[60px] md:py-[90px] lg:py-[120px]">
        <DotGrid className={dark ? "-right-10 top-0 h-72 w-72 opacity-30" : "-right-10 top-0 h-72 w-72 opacity-60"} />
        <div className="relative max-w-[820px]">
          <Reveal>
            <p className={`eyebrow flex items-center gap-2.5 ${dark ? "text-white/50" : ""}`}>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2 mt-4 max-w-[20ch] text-balance">{title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={`mt-5 max-w-[60ch] text-[16.5px] leading-relaxed md:text-[18px] ${dark ? "text-white/70" : "text-brand-grey"}`}>
              {body}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaButton to="/contact">Request a Growth Assessment</CtaButton>
              <CtaButton to="/services" variant={dark ? "outline" : "ink"}>
                Explore our capabilities
              </CtaButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}