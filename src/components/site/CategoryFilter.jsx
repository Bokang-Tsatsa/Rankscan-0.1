import { Link } from "@tanstack/react-router";
import { categories } from "@/content/articles";

export default function CategoryFilter({ active }) {
  const base =
    "rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors duration-300 whitespace-nowrap";

  return (
    <div className="flex flex-wrap gap-2">
      <Link
        to="/blog"
        className={`${base} ${!active ? "border-brand-ink bg-brand-ink text-white" : "border-brand-line bg-white text-brand-ink hover:border-brand-ink"}`}
      >
        All insights
      </Link>
      {categories.map((category) => (
        <Link
          key={category.slug}
          to="/blog/category/$category"
          params={{ category: category.slug }}
          className={`${base} ${
            active === category.slug
              ? "border-brand-ink bg-brand-ink text-white"
              : "border-brand-line bg-white text-brand-ink hover:border-brand-ink"
          }`}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}