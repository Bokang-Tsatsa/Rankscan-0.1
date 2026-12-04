import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import { nav, site } from "@/content/site";

function RollLabel({ label }) {
  return (
    <span className="relative block overflow-hidden leading-[1.35]">
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">{label}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full text-brand-orangeText transition-transform duration-300 ease-out group-hover:translate-y-0"
      >
        {label}
      </span>
    </span>
  );
}

export default function Navbar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white">
      <div className="shell flex h-[72px] items-center justify-between gap-4 md:h-[96px]">
        <Link to="/" aria-label="RankScan home" className="tap transition-opacity duration-300 hover:opacity-80">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-brand-line bg-white px-2 py-1.5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive(item.to) ? "page" : undefined}
              className={`group relative rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-300 ${
                isActive(item.to)
                  ? "bg-white text-brand-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(0,0,0,0.06),0_10px_26px_-8px_rgba(0,0,0,0.30)]"
                  : "text-brand-ink/75 hover:text-brand-ink"
              }`}
            >
              <RollLabel label={item.label} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="group hidden items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-[13.5px] font-medium text-brand-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-ink hover:text-white sm:inline-flex"
          >
            Request a Growth Assessment
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-line text-brand-ink transition-colors hover:border-brand-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto overscroll-contain border-t border-brand-line bg-white lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between py-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {nav.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.05, duration: 0.4 }}
                    className="border-b border-brand-line"
                  >
                    <Link
                      to={item.to}
                      className="flex items-center justify-between py-4 font-heading text-[30px] font-bold tracking-[-0.03em] text-brand-ink"
                    >
                      {item.label}
                      <ArrowUpRight className="h-6 w-6 text-brand-orange" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-10 space-y-4">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-4 text-[15px] font-medium text-brand-ink"
                >
                  Request a Growth Assessment
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="flex flex-col gap-1 text-[14px] text-brand-grey">
                  <a href={site.phoneHref} className="hover:text-brand-ink">
                    {site.phone}
                  </a>
                  <a href={site.whatsapp} target="_blank" rel="noreferrer" className="hover:text-brand-ink">
                    {site.whatsappLabel}
                  </a>
                  <span>{site.domain}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}