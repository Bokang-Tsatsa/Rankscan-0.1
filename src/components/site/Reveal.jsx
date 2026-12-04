import { useEffect, useRef } from "react";

// One shared observer for every reveal on the page; the animation itself is a CSS transition
// (compositor only), instead of a framer-motion instance per block.
let observer;
const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
  }
  return observer;
};

export default function Reveal({ children, delay = 0, y = 26, className = "", as: Tag = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--reveal-y": `${y}px`, "--reveal-delay": `${delay}s` }}>
      {children}
    </Tag>
  );
}
