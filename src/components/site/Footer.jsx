import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/site/Logo";
import Marquee from "@/components/site/Marquee";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { categories } from "@/content/articles";

const year = "2026";

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <Marquee
        items={["Analyse", "Identify", "Implement", "Measure", "Improve"]}
        className="border-y border-white/10 bg-brand-orange py-3 text-brand-ink"
      />

      <div className="shell pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="RankScan home" className="inline-flex text-white transition-opacity duration-300 hover:opacity-80">
              <Logo />
            </Link>
            <p className="mt-5 max-w-[38ch] text-[14.5px] leading-relaxed text-white/65">{site.description}</p>
            <div className="mt-7 flex flex-col gap-2 text-[14.5px]">
              <a href={site.phoneHref} className="w-fit text-white/85 transition-colors hover:text-brand-orange">
                {site.phone}
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-white/85 transition-colors hover:text-brand-orange"
              >
                {site.whatsappLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href={site.url} className="w-fit text-white/85 transition-colors hover:text-brand-orange">
                {site.domain}
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-white/40">Navigation</p>
            <ul className="mt-5 space-y-2.5 text-[14.5px]">
              <li>
                <Link to="/" className="text-white/75 transition-colors hover:text-brand-orange">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/75 transition-colors hover:text-brand-orange">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/75 transition-colors hover:text-brand-orange">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/results" className="text-white/75 transition-colors hover:text-brand-orange">
                  Results
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-white/75 transition-colors hover:text-brand-orange">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/75 transition-colors hover:text-brand-orange">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">Capabilities</p>
            <ul className="mt-5 space-y-2.5 text-[14.5px]">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    hash={service.id}
                    className="text-white/75 transition-colors hover:text-brand-orange"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">Insights</p>
            <ul className="mt-5 space-y-2.5 text-[14.5px]">
              <li>
                <Link to="/blog" className="text-white/75 transition-colors hover:text-brand-orange">
                  All articles
                </Link>
              </li>
              {categories.slice(0, 4).map((category) => (
                <li key={category.slug}>
                  <Link
                    to="/blog/category/$category"
                    params={{ category: category.slug }}
                    className="text-white/75 transition-colors hover:text-brand-orange"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-t border-white/10 pt-10">
          <p className="select-none font-heading text-[clamp(3.2rem,15vw,12rem)] font-bold leading-[0.8] tracking-[-0.055em] text-white/90">
            Rank<span className="text-brand-orange">Scan</span><span className="text-brand-orange">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-8 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} RankScan. All rights reserved.
          </p>
          <p className="max-w-[52ch] sm:text-right">
            Case studies, client reviews and performance figures are published only with client approval.
          </p>
        </div>
      </div>
    </footer>
  );
}