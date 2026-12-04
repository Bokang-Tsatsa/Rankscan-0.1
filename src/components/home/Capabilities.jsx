import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { images } from "@/content/images";
import { services } from "@/content/services";

const groups = [
  {
    title: "Find and be found",
    image: "svcSearch",
    alt: "A professional researching on a laptop in a bright minimal office",
    items: [services[0], services[1]],
  },
  {
    title: "Convert and acquire",
    image: "svcCampaigns",
    alt: "A creative team reviewing printed campaign visuals on a studio wall",
    items: [services[2], services[3]],
  },
  {
    title: "Retain and measure",
    image: "svcAnalytics",
    alt: "An analyst reviewing performance charts on a large monitor",
    items: [services[4], services[5]],
  },
];

export default function Capabilities() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <SectionHead
          eyebrow="Capabilities"
          title="Everything connected. Nothing working in isolation."
          body="Six capabilities, delivered as one system. Each one can stand alone, but the value comes from how they inform each other."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.07}>
              <div className="flex h-full flex-col rounded-2xl bg-brand-peach p-5">
                <Photo src={images[group.image]} alt={group.alt} ratio="aspect-[16/11]" className="mb-6" />
                <p className="eyebrow text-brand-orangeText">{group.title}</p>
                <ul className="mt-4 divide-y divide-brand-line/80 border-t border-brand-line/80">
                  {group.items.map((service) => (
                    <li key={service.id}>
                      <Link
                        to="/services"
                        hash={service.id}
                        className="group flex items-start gap-3 py-4 transition-colors"
                      >
                        <span className="mt-0.5 font-heading text-[11px] font-bold tracking-[0.1em] text-brand-orangeText">
                          {service.n}
                        </span>
                        <span className="flex-1">
                          <span className="block text-[15.5px] font-medium leading-snug text-brand-ink transition-colors group-hover:text-brand-orangeText">
                            {service.title}
                          </span>
                          <span className="mt-1 block text-[13px] leading-relaxed text-brand-grey">{service.short}</span>
                        </span>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-brand-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-orangeText" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}