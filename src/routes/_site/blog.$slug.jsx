import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ArticleBody from "@/components/site/ArticleBody";
import ArticleCard from "@/components/site/ArticleCard";
import Lightbox from "@/components/site/Lightbox";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Image } from "@/components/ui/image";
import { categoryName, formatDate, getArticle, relatedArticles } from "@/content/articles";
import { images } from "@/content/images";
import { articleSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/blog/$slug")({
  head: ({ params }) => {
    const slug = params?.slug || "";
    const article = getArticle(slug);
    if (!article) {
      return pageHead({
        title: "Article not found | RankScan",
        description: "This article is not available.",
        path: `/blog/${slug}`,
      });
    }
    const head = pageHead({
      title: `${article.title} | RankScan Insights`,
      description: article.excerpt,
      path: `/blog/${article.slug}`,
      type: "article",
    });
    return {
      ...head,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(articleSchema(article)) }],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = getArticle(slug);
  const [lightbox, setLightbox] = useState(false);

  if (!article) {
    return (
      <div className="shell py-24">
        <h1 className="h2">This article is not available.</h1>
        <p className="lede mt-4">It may have been moved or not published yet.</p>
        <Link to="/blog" className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-brand-orangeText">
          <ArrowLeft className="h-4 w-4" /> All insights
        </Link>
      </div>
    );
  }

  const related = relatedArticles(article);

  return (
    <>
      <article>
        <header className="border-b border-brand-line bg-white">
          <div className="shell py-10 md:py-14">
            <nav aria-label="Breadcrumb" className="text-[12.5px] text-brand-grey">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/blog" className="transition-colors hover:text-brand-ink">
                    Insights
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    to="/blog/category/$category"
                    params={{ category: article.category }}
                    className="transition-colors hover:text-brand-ink"
                  >
                    {categoryName(article.category)}
                  </Link>
                </li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[11.5px] uppercase tracking-[0.16em] text-brand-grey">
              <span className="rounded-full bg-brand-peach px-3 py-1 font-bold text-brand-orangeText">
                {categoryName(article.category)}
              </span>
              <span>{formatDate(article.date)}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-line" />
              <span>{article.readingTime} min read</span>
            </div>

            <h1 className="h1 mt-6 max-w-[24ch] text-balance">{article.title}</h1>
            <p className="lede mt-6 max-w-[64ch]">{article.excerpt}</p>
            <p className="mt-6 text-[13px] text-brand-grey">
              Published by <span className="text-brand-ink">RankScan</span> · {formatDate(article.date)}
            </p>
          </div>
        </header>

        <div className="shell pt-8 md:pt-10">
          <button
            type="button"
            onClick={() => setLightbox(true)}
            aria-label="Open cover image"
            className="block w-full cursor-zoom-in overflow-hidden rounded-2xl"
          >
            <Image
              src={images[article.image]}
              alt={article.imageAlt}
              className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out hover:scale-[1.02]"
            />
          </button>
        </div>

        <div className="shell grid gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="max-w-[70ch]">
            <ArticleBody blocks={article.body} />

            <div className="mt-12 rounded-2xl bg-brand-peach p-6 md:p-8">
              <p className="eyebrow text-brand-orangeText">Next step</p>
              <h2 className="h3 mt-3">Find out where your business actually stands.</h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-brand-ink/80">
                A growth assessment covers the website, visibility, acquisition and measurement, then sets out what should
                happen first.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-ink px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-black"
              >
                Request a Growth Assessment
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-brand-line p-6">
              <p className="eyebrow">In this category</p>
              <ul className="mt-4 space-y-3">
                {related.slice(0, 2).map((item) => (
                  <li key={item.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: item.slug }}
                      className="text-[13.5px] leading-snug text-brand-ink/85 transition-colors hover:text-brand-orangeText"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-brand-line pt-5">
                <p className="eyebrow">Written by</p>
                <p className="mt-2 text-[13.5px] text-brand-ink">RankScan</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-brand-grey">
                  Software powered digital growth and optimisation.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="section border-t border-brand-line bg-brand-surface">
        <div className="shell">
          <h2 className="h3">Related articles</h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.05}>
                <ArticleCard article={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <Lightbox open={lightbox} onClose={() => setLightbox(false)} src={images[article.image]} alt={article.imageAlt} />
    </>
  );
}