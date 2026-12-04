import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { images } from "@/content/images";
import { industries } from "@/content/site";

export default function Industries() {
  const withImages = industries.filter((industry) => industry.image);
  const withoutImages = industries.filter((industry) => !industry.image);

  return (
    <section className="section border-t border-brand-line bg-white">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16">
          <SectionHead
            eyebrow="Who we work with"
            title="Industry independent by design."
          />
          <Reveal delay={0.08}>
            <p className="text-[15.5px] leading-relaxed text-brand-grey">
              RankScan works with established businesses, not with a single sector. The method holds across markets
              because the questions are the same: how customers find you, what they do next, and what the business can
              prove. The categories below describe the types of businesses the system is built for. They are not a list
              of claimed clients.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {withImages.map((industry, index) => (
            <Reveal key={industry.name} delay={index * 0.05}>
              <div className="group relative overflow-hidden rounded-2xl">
                <Photo
                  src={images[industry.image]}
                  alt={`Representative environment for ${industry.name.toLowerCase()}`}
                  ratio="aspect-[4/3]"
                  rounded="rounded-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-heading text-[18px] font-bold tracking-[-0.02em] text-white">{industry.name}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">{industry.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {withoutImages.map((industry) => (
              <div key={industry.name} className="rounded-2xl border border-brand-line bg-brand-surface p-5">
                <h3 className="font-heading text-[15.5px] font-bold tracking-[-0.01em] text-brand-ink">{industry.name}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-brand-grey">{industry.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}