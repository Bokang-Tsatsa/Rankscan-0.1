import { createFileRoute, Link } from "@tanstack/react-router";
import ArticleCard from "@/components/site/ArticleCard";
import CategoryFilter from "@/components/site/CategoryFilter";
import Reveal from "@/components/site/Reveal";
import { articlesByCategory, categories, categoryName } from "@/content/articles";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/blog/category/$category")({
  head: ({ params }) => {
    const slug = params?.category || "";
    const name = categoryName(slug);
    return pageHead({
      title: `${name} articles | RankScan Insights`,
      description: `Original RankScan articles on ${name.toLowerCase()}, written for business owners and decision makers.`,
      path: `/blog/category/${slug}`,
    });
  },
  component: Category,
});

function Category() {
  const { category } = Route.useParams();
  const items = articlesByCategory(category);
  const name = categoryName(category);
  const known = categories.some((item) => item.slug === category);

  return (
    <>
      <section className="border-b border-brand-line bg-white">
        <div className="shell py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-brand-grey">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/blog" className="transition-colors hover:text-brand-ink">
                  Insights
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-brand-ink">{known ? name : "Category not found"}</li>
            </ol>
          </nav>
          <h1 className="h1 mt-6 max-w-[22ch] text-balance">{known ? name : "This category does not exist."}</h1>
          <p className="lede mt-5 max-w-[58ch]">
            {known
              ? `${items.length} ${items.length === 1 ? "article" : "articles"} in this category.`
              : "The category you requested is not one of the RankScan insight categories."}
          </p>
          <div className="mt-8">
            <CategoryFilter active={known ? category : undefined} />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          {items.length > 0 ? (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((article, index) => (
                <Reveal key={article.slug} delay={Math.min(index, 3) * 0.05}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-brand-peach p-8">
              <p className="text-[15px] leading-relaxed text-brand-ink/80">
                No articles have been published in this category yet. Browse{" "}
                <Link to="/blog" className="font-medium text-brand-orangeText underline underline-offset-4">
                  all insights
                </Link>{" "}
                in the meantime.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}