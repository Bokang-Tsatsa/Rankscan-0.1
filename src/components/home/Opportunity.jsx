import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import CtaButton from "@/components/site/CtaButton";
import { images } from "@/content/images";

const panels = [
  {
    n: "01",
    title: "Website and digital experience",
    image: "panelExperience",
    alt: "A bright modern office interior with glass partitions and people passing through",
    body: "The website is the part of the system where interest either becomes an enquiry or disappears. Structure, speed, clarity and the enquiry pathway are treated as commercial infrastructure rather than design preferences.",
    deliverables: ["Page purpose and structure review", "Enquiry pathway redesign", "Performance and technical corrections"],
    to: "/services",
    hash: "website-conversion",
  },
  {
    n: "02",
    title: "Customer acquisition and visibility",
    image: "panelAcquisition",
    alt: "A handshake between two business people in a bright meeting room",
    body: "Visibility without qualification produces cost. Acquisition work connects the searches and channels that carry commercial intent to the pages and offers that can convert them.",
    deliverables: ["Search opportunity analysis", "Campaign planning and delivery", "Audience and channel assessment"],
    to: "/services",
    hash: "demand-generation",
  },
  {
    n: "03",
    title: "Measurement and optimisation",
    image: "panelMeasurement",
    alt: "A team reviewing printed performance charts on a meeting room wall",
    body: "Reporting should answer whether the business is better off. Measurement is configured so enquiries, qualified leads and revenue can be traced to the work that produced them.",
    deliverables: ["Measurement framework", "Conversion and event tracking", "Reporting and review cycle"],
    to: "/services",
    hash: "analytics-optimisation",
  },
];

export default function Opportunity() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <SectionHead
          eyebrow="Where growth is won or lost"
          title="Your digital presence should work as one system."
          body="Three areas determine whether digital investment produces commercial return. They are rarely improved in isolation, and they are never improved by accident."
        />

        <div className="mt-12 space-y-5">
          {panels.map((panel, index) => (
            <Reveal key={panel.n} delay={index * 0.05}>
              <div className={`grid items-stretch gap-0 overflow-hidden rounded-2xl border border-brand-line bg-white lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <Photo
                  src={images[panel.image]}
                  alt={panel.alt}
                  ratio="aspect-[16/11] lg:aspect-auto lg:h-full"
                  rounded="rounded-none"
                  className="min-h-[240px]"
                />
                <div className="flex flex-col justify-between p-7 md:p-10">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-[11px] font-bold tracking-[0.12em] text-brand-orangeText">{panel.n}</span>
                      <span aria-hidden="true" className="h-px w-8 bg-brand-line" />
                    </div>
                    <h3 className="h3 mt-4">{panel.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-brand-grey">{panel.body}</p>
                    <ul className="mt-6 space-y-2">
                      {panel.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-brand-ink/80">
                          <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8">
                    <CtaButton to={panel.to} hash={panel.hash} variant="ghost" className="text-[13.5px]">
                      See what this includes
                    </CtaButton>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}