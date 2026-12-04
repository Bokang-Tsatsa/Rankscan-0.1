import { createFileRoute } from "@tanstack/react-router";
import { articles } from "@/content/articles";
import { caseStudies } from "@/content/caseStudies";
import { site } from "@/content/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPaths = ["/", "/about", "/services", "/results", "/pricing", "/blog", "/contact"];
        const articlePaths = articles.map((article) => `/blog/${article.slug}`);
        const categoryPaths = [
          "/blog/category/digital-growth-strategy",
          "/blog/category/search-visibility",
          "/blog/category/website-conversion",
          "/blog/category/demand-generation",
          "/blog/category/analytics-attribution",
          "/blog/category/crm-automation",
          "/blog/category/marketing-technology-ai",
        ];
        const casePaths = caseStudies.map((study) => `/results/${study.slug}`);

        const urls = [...staticPaths, ...articlePaths, ...categoryPaths, ...casePaths]
          .map((path) => `  <url><loc>${site.url}${path === "/" ? "/" : path}</loc></url>`)
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});