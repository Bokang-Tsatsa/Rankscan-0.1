import marketingReports from "./marketing-reports-revenue";
import leadsIntoCustomers from "./leads-into-customers";
import trafficPoorMeasure from "./traffic-poor-measure";
import growthStrategy from "./digital-growth-strategy-commercial-objectives";
import competitors from "./competitors-digital-channels";
import crmAutomation from "./crm-automation-lead-management";
import websiteConversion from "./website-conversion-problems";
import measureContribution from "./measure-digital-marketing-contribution";
import growthBudget from "./digital-growth-budget";
import technicalAudit from "./technical-website-audit";
import localSearch from "./multi-branch-local-search";
import aiMarketing from "./ai-in-marketing-practical";

export const categories = [
  { slug: "digital-growth-strategy", name: "Digital growth strategy" },
  { slug: "search-visibility", name: "Search and visibility" },
  { slug: "website-conversion", name: "Website performance and conversion" },
  { slug: "demand-generation", name: "Demand generation" },
  { slug: "analytics-attribution", name: "Analytics and attribution" },
  { slug: "crm-automation", name: "CRM and automation" },
  { slug: "marketing-technology-ai", name: "Marketing technology and AI" },
];

export const articles = [
  marketingReports,
  leadsIntoCustomers,
  trafficPoorMeasure,
  growthStrategy,
  competitors,
  crmAutomation,
  websiteConversion,
  measureContribution,
  growthBudget,
  technicalAudit,
  localSearch,
  aiMarketing,
].sort((a, b) => (a.date < b.date ? 1 : -1));

export const categoryName = (slug) => categories.find((category) => category.slug === slug)?.name || "Insights";

export const articlesByCategory = (slug) => articles.filter((article) => article.category === slug);

export const getArticle = (slug) => articles.find((article) => article.slug === slug);

export const relatedArticles = (article, count = 3) => {
  const sameCategory = articles.filter((item) => item.slug !== article.slug && item.category === article.category);
  const others = articles.filter((item) => item.slug !== article.slug && item.category !== article.category);
  return [...sameCategory, ...others].slice(0, count);
};

export const formatDate = (value) =>
  new Date(`${value}T09:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });