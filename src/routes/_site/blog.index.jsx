import { createFileRoute } from "@tanstack/react-router";
import ArticleCard from "@/components/site/ArticleCard";
import CategoryFilter from "@/components/site/CategoryFilter";
import NewsletterForm from "@/components/site/NewsletterForm";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { articles, formatDate } from "@/content/articles";
import { images } from "@/content/images";
import { Image } from "@/components/ui/image";
import { Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/blog/")({
  head: () =>
    pageHead({
      title: "Insights | Practical writing on digital growth and measurement",
      description:
        "Original articles on digital growth strategy, search visibility, website conversion, demand generation, analytics, CRM and marketing technology.",
      path: "/blog",
    }),
  component: Insights,
});

function Insights() {
  const [featured, ...rest] = articles;

  return (
    <>
      <section className="border-b border-brand-line bg-white">
        <div className="shell py-12 md:py-16 lg:py-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-2.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
              Insights
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="h1 mt-5 max-w-[22ch] text-balance">Writing for people who have to make the decision.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede mt-6 max-w-[62ch]">
              Practical articles on growth strategy, visibility, conversion, acquisition and measurement. No research
              findings are invented, and any external statistic is attributed to its source.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9">
              <CategoryFilter />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <Reveal>
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group grid gap-8 rounded-2xl border border-brand-line p-4 transition-colors hover:border-brand-ink/25 md:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-brand-surface">
                <Image
                  src={images[featured.image]}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-brand-grey">
                  <span className="rounded-full bg-brand-peach px-3 py-1 font-bold text-brand-orangeText">Featured</span>
                  <span>{formatDate(featured.date)}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-line" />
                  <span>{featured.readingTime} min read</span>
                </div>
                <h2 className="mt-5 font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-brand-grey">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 border-b border-brand-ink/20 pb-0.5 text-[13.5px] font-medium text-brand-ink transition-colors group-hover:border-brand-orange group-hover:text-brand-orangeText">
                  Read the article
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, index) => (
              <Reveal key={article.slug} delay={Math.min(index, 3) * 0.05}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-brand-line bg-brand-surface">
        <div className="shell">
          <SectionHead
            eyebrow="Newsletter"
            title="One useful email, occasionally."
            body="A short note when a new article is published. No drip sequence, no daily prompts, and one click to unsubscribe."
            align="center"
          />
          <div className="mx-auto mt-8 max-w-[560px]">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}