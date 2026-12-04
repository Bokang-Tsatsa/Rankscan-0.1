export default function Marquee({ items, className = "", speed = 30 }) {
  const loop = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max items-center" style={{ "--marquee-duration": `${speed}s` }}>
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-[13px] font-bold uppercase tracking-[0.28em]">{item}</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
          </span>
        ))}
      </div>
    </div>
  );
}
