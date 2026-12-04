import { Link } from "@tanstack/react-router";
import Photo from "@/components/site/Photo";
import { images } from "@/content/images";
import { categoryName, formatDate } from "@/content/articles";

export default function ArticleCard({ article, featured = false }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to="/blog/$slug"
        params={{ slug: article.slug }}
        className="block focus-visible:outline-none"
        aria-label={article.title}
      >
        <Photo
          src={images[article.image]}
          alt={article.imageAlt}
          ratio={featured ? "aspect-[16/10]" : "aspect-[4/3]"}
          className="mb-5"
        />
      </Link>
      <div className="flex flex-wrap items-center gap-3 text-[11.5px] uppercase tracking-[0.16em] text-brand-grey">
        <Link
          to="/blog/category/$category"
          params={{ category: article.category }}
          className="tap font-bold text-brand-orangeText transition-opacity hover:opacity-70"
        >
          {categoryName(article.category)}
        </Link>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-line" />
        <span>{formatDate(article.date)}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-line" />
        <span>{article.readingTime} min read</span>
      </div>
      <h3 className={`mt-3 font-heading font-bold tracking-[-0.02em] ${featured ? "text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1]" : "text-[19px] leading-[1.25]"}`}>
        <Link to="/blog/$slug" params={{ slug: article.slug }} className="transition-colors hover:text-brand-orange">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-brand-grey">{article.excerpt}</p>
      <Link
        to="/blog/$slug"
        params={{ slug: article.slug }}
        className="tap mt-5 inline-flex w-fit items-center gap-1.5 border-b border-brand-ink/20 pb-0.5 text-[13px] font-medium text-brand-ink transition-colors hover:border-brand-orange hover:text-brand-orange"
      >
        Read the article
      </Link>
    </article>
  );
}