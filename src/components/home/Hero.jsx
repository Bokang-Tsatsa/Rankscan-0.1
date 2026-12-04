import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import CtaButton from "@/components/site/CtaButton";
import DotGrid from "@/components/site/DotGrid";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { images } from "@/content/images";

export default function Hero() {
  const photoRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start start", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [0, 46]);

  return (
    <section className="relative overflow-hidden bg-white">
      <DotGrid className="-left-24 top-10 h-[380px] w-[380px] opacity-70" />
      <div className="shell relative grid gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16 lg:pb-24">
        <div className="relative z-10">
          <Reveal delay={0.06}>
            <h1 className="h1 text-balance">
              Make better digital decisions.{" "}
              <span className="text-brand-grey">Build measurable growth.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="lede mt-7 max-w-[54ch]">
              RankScan combines proprietary analysis technology with expert implementation to help established
              businesses improve their digital performance, attract the right customers and understand what is driving
              commercial results.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <CtaButton to="/contact">Request a Growth Assessment</CtaButton>
              <CtaButton to="/services" variant="outline">
                Explore Our Capabilities
              </CtaButton>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-brand-line pt-6 text-[13px] text-brand-grey">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-orange" />
                05 connected operating stages
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-orange" />
                06 core capabilities
              </span>
              <Link to="/about" className="font-medium text-brand-ink underline decoration-brand-line underline-offset-4 transition-colors hover:decoration-brand-orange">
                How we work
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute -left-4 top-10 hidden h-24 w-24 rounded-2xl bg-brand-peachDeep lg:block" />
          <motion.div ref={photoRef} style={reduce ? undefined : { y: parallax }}>
            <Photo
              src={images.heroHome}
              alt="Two business professionals reviewing a printed roadmap at a table in a bright office"
              ratio="aspect-[4/5] lg:aspect-[4/4.7]"
              className="relative"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}