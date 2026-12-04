import { motion, useReducedMotion } from "framer-motion";

export default function Marquee({ items, className = "", speed = 30 }) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max items-center"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-[13px] font-bold uppercase tracking-[0.28em]">{item}</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}