import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Methodology from "@/components/home/Methodology";
import Stats from "@/components/home/Stats";
import Capabilities from "@/components/home/Capabilities";
import HowItWorks from "@/components/home/HowItWorks";
import Opportunity from "@/components/home/Opportunity";
import Industries from "@/components/home/Industries";
import FeaturedInsights from "@/components/home/FeaturedInsights";
import Testimonials from "@/components/home/Testimonials";
import PricingStrip from "@/components/home/PricingStrip";
import Faq from "@/components/home/Faq";
import CtaBand from "@/components/site/CtaBand";
import { organisationSchema } from "@/lib/seo";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "RankScan | Software powered digital growth and optimisation" },
      {
        name: "description",
        content:
          "RankScan combines proprietary analysis technology with expert implementation to help established businesses improve digital performance and measure commercial results.",
      },
      { property: "og:title", content: "RankScan | Software powered digital growth and optimisation" },
      {
        property: "og:description",
        content:
          "One connected system for understanding, improving and measuring digital business growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://rankscan.co.za/" },
    ],
    links: [{ rel: "canonical", href: "https://rankscan.co.za/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organisationSchema) }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Methodology />
      <Stats />
      <Capabilities />
      <HowItWorks />
      <Opportunity />
      <Industries />
      <FeaturedInsights />
      <Testimonials />
      <PricingStrip />
      <Faq />
      <CtaBand />
    </>
  );
}