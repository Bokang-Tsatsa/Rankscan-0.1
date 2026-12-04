import Reveal from "@/components/site/Reveal";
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
  return (
    <div className={`group relative overflow-hidden bg-brand-surface ${rounded} ${ratio} ${className}`}>
      <Reveal y={10} className="h-full w-full">
        <Image
          src={src}
          alt={alt}
          fittingType={fittingType}
          loading={priority ? "eager" : "lazy"}
          className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-out ${
            zoom ? "group-hover:scale-[1.045]" : ""
          }`}
        />
      </Reveal>
    </div>
  );
}