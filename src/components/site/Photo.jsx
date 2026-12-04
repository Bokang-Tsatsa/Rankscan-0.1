import { motion, useReducedMotion } from "framer-motion";
import { Image } from "@/components/ui/image";

export default function Photo({
  src,
  alt,
  className = "",
  ratio = "aspect-[4/3]",
  rounded = "rounded-2xl",
  zoom = true,
  priority = false,
  fittingType = "fill",
}) {
  const reduce = useReducedMotion();

  return (
    <div className={`group relative overflow-hidden bg-brand-surface ${rounded} ${ratio} ${className}`}>
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { clipPath: "inset(0 0 12% 0)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={src}
          alt={alt}
          fittingType={fittingType}
          loading={priority ? "eager" : "lazy"}
          className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-out ${
            zoom ? "group-hover:scale-[1.045]" : ""
          }`}
        />
      </motion.div>
    </div>
  );
}