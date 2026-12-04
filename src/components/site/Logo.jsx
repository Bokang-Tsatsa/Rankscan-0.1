export default function Logo({ className = "", size = "md" }) {
  const wordSize = size === "lg" ? "text-[24px] md:text-[26px]" : "text-[21px] md:text-[23px]";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-[26px] w-[26px] shrink-0 md:h-[29px] md:w-[29px]" aria-hidden="true" focusable="false">
        <rect
          x="0.9"
          y="0.9"
          width="30.2"
          height="30.2"
          rx="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          opacity="0.75"
        />
        <path d="M11 11a10 10 0 0 1 10 10" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M11 15a6 6 0 0 1 6 6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="11" cy="21" r="2.5" className="fill-brand-orange" />
      </svg>
      <span className={`font-heading font-bold leading-none tracking-[-0.04em] ${wordSize}`}>
        Rank<span className="text-brand-orange">Scan</span>
      </span>
    </span>
  );
}