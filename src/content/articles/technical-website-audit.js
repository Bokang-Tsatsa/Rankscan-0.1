export default {
  slug: "what-a-technical-website-audit-should-tell-you",
  title: "What a technical website audit should actually tell you",
  category: "website-conversion",
  excerpt:
    "An audit that lists two hundred issues has not prioritised anything. A useful one answers five questions in the order that matters.",
  date: "2026-11-28",
  readingTime: 7,
  image: "artReports",
  imageAlt: "Printed reports and charts spread across a desk",
  body: [
    {
      type: "p",
      text: "Technical audits have become a commodity. Automated tools produce a document with a score at the top and a long list of findings below it, and the report is delivered as though the length of the list were the value. It is not. A long list of problems with no commercial ordering is a reason to feel anxious, not a plan.",
    },
    {
      type: "p",
      text: "A technical audit is worth paying for when it answers five questions clearly. If it does not, it is a scan rather than an audit.",
    },
    { type: "h2", text: "One: can the site be crawled and indexed properly?" },
    {
      type: "p",
      text: "This is the foundation. If important pages are blocked, duplicated, redirected in a chain or excluded by a tag nobody remembers adding, nothing built on top of them will perform. The answer should be a short list of pages affected and the specific cause for each, not a count of warnings.",
    },
    { type: "h2", text: "Two: does the site load quickly enough for the people using it?" },
    {
      type: "p",
      text: "Speed is usually reported as a score, which is the least useful form. What matters is which pages are slow, what makes them slow, and how much of the delay is server, media, script or third party code. A site can score badly because of one oversized image on the homepage and be perfectly fast everywhere else. The audit should say so.",
    },
    { type: "h2", text: "Three: is the structure understandable to a search engine and a buyer?" },
    {
      type: "p",
      text: "A structure problem looks like this: services are buried under a menu called Solutions, the pages that describe what the business sells are thinner than the pages that describe the company, and two pages compete for the same topic. The audit should identify which pages carry commercial weight, which are competing, and what the hierarchy should be instead.",
    },
    { type: "h2", text: "Four: is measurement actually working?" },
    {
      type: "p",
      text: "This is the section most audits leave out. Tracking that records page views but not enquiries is not measurement. The audit should confirm which conversion actions exist, whether they fire correctly on mobile, whether form submissions are captured, and whether the data in reporting can be trusted. A site with a broken enquiry event will produce confident reports that are simply wrong.",
    },
    { type: "h2", text: "Five: what is the commercial consequence of each finding?" },
    {
      type: "p",
      text: "Every finding needs a consequence attached. A missing meta description is a minor issue. A blocked service page, an enquiry form that fails on a phone, or a redirect loop on the page that receives paid traffic are serious. The difference is not technical severity. It is whether the problem interrupts a buyer.",
    },
    { type: "h2", text: "What a good audit document looks like" },
    {
      type: "ul",
      items: [
        "A one page summary of the three or four issues that matter most.",
        "Each issue stated with its commercial consequence, not only its technical description.",
        "An effort estimate and an owner for every recommendation.",
        "A clear separation between corrections, structural work and longer programmes.",
        "A baseline recorded, so the effect of the work can be measured later.",
      ],
    },
    { type: "h2", text: "The sign of a bad audit" },
    {
      type: "p",
      text: "Length. A document with three hundred rows and no priority order shifts the hard work back onto the client, who now has to decide what matters. The value of an audit is in judgement, and judgement looks like a short list with reasons attached.",
    },
    { type: "h2", text: "Conclusion" },
    {
      type: "p",
      text: "A technical audit is only useful if it changes what happens next. Ask for the five questions above to be answered directly, in order, and for the recommendations to be sequenced by impact rather than by category. Everything else is detail that belongs in an appendix.",
    },
  ],
};