import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { images } from "@/content/images";

export default function PageHero({ eyebrow, title, body, image, imageAlt, meta, children }) {
  return (
    <section className="border-b border-brand-line bg-white">
      <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-20">
        <div>
          {eyebrow && (
            <Reveal>
              <p className="eyebrow flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                {eyebrow}
              </p>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="h1 mt-5 max-w-[20ch] text-balance">{title}</h1>
          </Reveal>
          {body && (
            <Reveal delay={0.1}>
              <p className="lede mt-6 max-w-[56ch]">{body}</p>
            </Reveal>
          )}
          {meta && (
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-brand-line pt-6 text-[13px] text-brand-grey">
                {meta.map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-orange" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          )}
          {children}
        </div>

        {image && (
          <Photo
            src={images[image]}
            alt={imageAlt}
            ratio="aspect-[4/3] lg:aspect-[4/3.4]"
            priority
          />
        )}
      </div>
    </section>
  );
}