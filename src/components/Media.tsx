import Image from "next/image";
import { asset } from "@/lib/asset";

type Props = {
  src?: string;
  alt: string;
  ratio?: string; // CSS aspect-ratio, e.g. "16/9". Omit to fill the parent.
  sizes?: string;
  priority?: boolean;
  className?: string;
};

// Renders the image when we have one, otherwise a branded placeholder,
// so the layout is final before the photo/video assets arrive.
export function Media({ src, alt, ratio, sizes = "100vw", priority, className = "" }: Props) {
  return (
    <div className={`media ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      {src ? (
        <Image src={asset(src)} alt={alt} fill sizes={sizes} priority={priority} className="media__img" />
      ) : (
        <div className="media__ph" role="img" aria-label={alt}>
          <span>{alt}</span>
        </div>
      )}
    </div>
  );
}
