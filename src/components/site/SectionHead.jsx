import Reveal from "@/components/site/Reveal";

export default function SectionHead({ eyebrow, title, body, align = "left", className = "", children }) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal>
          <p className="eyebrow flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="h2 mt-4 max-w-[18ch] text-balance">{title}</h2>
      </Reveal>
      {body && (
        <Reveal delay={0.1}>
          <p className={`lede mt-5 max-w-[62ch] ${align === "center" ? "mx-auto" : ""}`}>{body}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}