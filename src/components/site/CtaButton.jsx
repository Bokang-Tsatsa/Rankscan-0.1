import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full text-[14px] font-medium transition-all duration-300 will-change-transform";

const variants = {
  solid: "bg-brand-orange px-6 py-3.5 text-brand-ink transition-colors hover:text-white hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(255,96,54,0.75)]",
  ink: "bg-brand-ink px-6 py-3.5 text-white hover:-translate-y-0.5 hover:bg-black",
  outline: "border border-brand-line bg-white px-6 py-3.5 text-brand-ink hover:-translate-y-0.5 hover:border-brand-ink",
  ghost: "px-0 py-0 text-brand-ink",
};

export default function CtaButton({ to, href, children, variant = "solid", className = "", arrow = true, ...rest }) {
  const classes = `${base} ${variants[variant] || variants.solid} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      )}
      {variant === "solid" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 z-0 translate-y-full bg-brand-ink transition-transform duration-500 ease-out group-hover:translate-y-0"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} {...rest}>
      {inner}
    </Link>
  );
}