import { Link } from "@tanstack/react-router";
import ArticleCard from "@/components/site/ArticleCard";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { articles } from "@/content/articles";

export default function FeaturedInsights() {
  const [lead, ...rest] = articles.slice(0, 4);

  return (
    <section className="section bg-brand-surface">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Insights"
            title="Thinking worth the time."
            body="Practical writing on growth strategy, visibility, conversion, acquisition and measurement."
          />
          <Reveal delay={0.1}>
            <Link
              to="/blog"
              className="tap inline-flex items-center gap-1.5 border-b border-brand-ink/20 pb-0.5 text-[13.5px] font-medium text-brand-ink transition-colors hover:border-brand-orange hover:text-brand-orange"
            >
              All insights
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <ArticleCard article={lead} featured />
          </Reveal>
          <div className="flex flex-col divide-y divide-brand-line">
            {rest.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.06}>
                <div className="py-6 first:pt-0 last:pb-0">
                  <ArticleCard article={article} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}