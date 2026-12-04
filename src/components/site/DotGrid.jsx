export default function DotGrid({ className = "" }) {
  return <div aria-hidden="true" className={`dot-grid pointer-events-none absolute ${className}`} />;
}