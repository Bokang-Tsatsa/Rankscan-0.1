export const packages = [
  {
    id: "growth",
    number: "01",
    tag: "Entry package",
    name: "Growth",
    price: "R3 000",
    period: "/ month",
    positioning: "For one established business operating in one primary market.",
    intro:
      "The objective is to understand the company's current digital performance and systematically improve it.",
    includesLabel: "What the client receives",
    includes: [
      {
        service: "Initial digital audit",
        detail: "Comprehensive assessment of website, search presence, competitors and digital performance",
      },
      { service: "Search intelligence", detail: "Keyword research, search demand analysis and competitor gap analysis" },
      {
        service: "Website analysis",
        detail: "Technical performance, user experience, website structure and conversion opportunities",
      },
      { service: "Analytics setup", detail: "Google Analytics 4 configuration and conversion event tracking" },
      { service: "Competitor monitoring", detail: "Review of key competitors and their digital positioning" },
      { service: "Command Center", detail: "Centralised performance dashboard" },
      { service: "Monthly reporting", detail: "Report covering visibility, website activity, enquiries and conversions" },
      { service: "Growth roadmap", detail: "Prioritised list of improvements and implementation recommendations" },
      { service: "Implementation", detail: "Up to 2 website page improvements per month" },
    ],
    extrasLabel: null,
    extras: [],
    rhythm: {
      title: "How the monthly engagement works",
      items: [
        "Week 1: Review performance and identify opportunities.",
        "Week 2: Prioritise improvements and implement changes.",
        "Week 3: Website, visibility and conversion optimisation.",
        "Week 4: Review measurements and deliver the monthly report.",
      ],
    },
    example: null,
    outcome:
      "The client understands where their digital presence stands and has an ongoing programme of measurable improvements.",
  },
  {
    id: "market-expansion",
    number: "02",
    tag: "Growth package",
    name: "Market Expansion",
    price: "R4 500",
    period: "/ month",
    positioning: "For established businesses expanding into multiple markets, regions or customer segments.",
    intro: "Everything in Growth, plus broader market analysis and more implementation capacity.",
    includesLabel: null,
    includes: [],
    extrasLabel: "Everything included in Growth, plus",
    extras: [
      { service: "Multi-market intelligence", detail: "Search and competitor analysis across up to 3 target markets" },
      { service: "Geographic visibility", detail: "Strategy for improving visibility across different locations" },
      { service: "Market comparison", detail: "Compare digital performance and opportunities across target markets" },
      { service: "Wider content programme", detail: "More landing pages and market-specific content improvements" },
      { service: "Implementation", detail: "Up to 4 website page improvements per month" },
      { service: "Strategy sessions", detail: "2 strategy sessions every month" },
      { service: "Expanded reporting", detail: "Compare performance across markets and identify new opportunities" },
    ],
    rhythm: null,
    example: {
      title: "Example",
      intro:
        "Imagine a business operating in Johannesburg that wants to expand into Cape Town and Durban. RankScan would:",
      steps: [
        "Analyse the Johannesburg market.",
        "Research Cape Town competitors and customer demand.",
        "Research Durban competitors and customer demand.",
        "Identify website and visibility gaps in each market.",
        "Improve relevant landing pages and customer journeys.",
        "Compare performance across the three markets.",
      ],
    },
    outcome:
      "The business has a structured approach to expanding its digital presence without treating every new market as an entirely separate project.",
  },
  {
    id: "market-leader",
    number: "03",
    tag: "Enterprise engagement",
    name: "Market Leader",
    price: "R6 500+",
    period: "/ month",
    positioning:
      "For larger businesses, multi location organisations and companies with complex marketing and sales operations.",
    intro:
      "Everything in Market Expansion, plus deeper technology integration, attribution and strategic oversight.",
    includesLabel: null,
    includes: [],
    extrasLabel: "Everything included in Market Expansion, plus",
    extras: [
      { service: "Custom dashboards", detail: "Reporting environments built around the company's specific KPIs" },
      { service: "CRM integration", detail: "Connect relevant customer relationship management systems" },
      {
        service: "Lead attribution",
        detail: "Understand which marketing channels contribute to enquiries and customers",
      },
      {
        service: "Advanced measurement",
        detail: "More detailed reporting across locations, channels and customer journeys",
      },
      { service: "Quarterly strategy reviews", detail: "Four major strategic reviews throughout the year" },
      { service: "Annual growth roadmap", detail: "A structured twelve month digital growth plan" },
      {
        service: "Multi location analysis",
        detail: "Compare performance and opportunities across business locations",
      },
      {
        service: "Advanced optimisation",
        detail: "More complex improvements based on reporting and business requirements",
      },
    ],
    rhythm: null,
    example: {
      title: "Example",
      intro: "Imagine a company with 15 branches operating across South Africa. RankScan could help the business:",
      steps: [
        "Monitor digital visibility across its locations.",
        "Identify which locations have the greatest growth opportunities.",
        "Connect website enquiries to its CRM.",
        "Track where leads originate.",
        "Analyse which channels generate qualified customers.",
        "Build reporting around the company's commercial KPIs.",
        "Develop an annual optimisation strategy.",
      ],
    },
    outcome:
      "Management has a much clearer picture of digital performance across the entire organisation.",
  },
];

export const comparison = {
  columns: ["Growth", "Market Expansion", "Market Leader"],
  rows: [
    { label: "Monthly price", values: ["R3 000", "R4 500", "R6 500+"] },
    { label: "Target markets", values: ["1", "Up to 3", "Multiple"] },
    { label: "Initial digital audit", values: [true, true, true] },
    { label: "Search intelligence", values: [true, true, true] },
    { label: "Competitor analysis", values: [true, true, true] },
    { label: "Analytics configuration", values: [true, true, true] },
    { label: "Performance dashboard", values: ["Standard", "Expanded", "Custom"] },
    { label: "Page improvements per month", values: ["2", "4", "Scoped"] },
    { label: "Strategy sessions", values: ["As agreed", "2 per month", "Quarterly reviews"] },
    { label: "CRM integration", values: [false, false, "Included, scoped"] },
    { label: "Lead attribution", values: ["Standard tracking", "Expanded tracking", "Advanced integrations"] },
    { label: "Annual growth roadmap", values: [false, false, true] },
    { label: "Custom dashboards", values: [false, false, true] },
    { label: "Quarterly strategy reviews", values: [false, false, true] },
  ],
};

export const exclusions = [
  {
    title: "Media and advertising spend",
    detail: "Budget paid to Google, Meta or other advertising platforms is billed by those platforms.",
  },
  {
    title: "Website redesigns and rebuilds",
    detail: "A full redesign or rebuild is scoped and quoted as a separate project.",
  },
  {
    title: "Software subscriptions and licences",
    detail: "CRM platforms, tools and third party licences are billed by their providers.",
  },
  {
    title: "Large custom software development",
    detail: "Substantial development work is scoped and quoted separately.",
  },
  {
    title: "Unlimited content production",
    detail: "Content is produced to the agreed monthly allocation.",
  },
  {
    title: "Additional markets",
    detail: "Markets beyond the agreed package are added by written agreement.",
  },
  {
    title: "Work beyond the monthly allocation",
    detail: "Additional implementation is quoted before any of it begins.",
  },
];