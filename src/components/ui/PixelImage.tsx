import Image from "next/image";
import type { ComponentProps } from "react";
import type { PixelImage as PixelImageData } from "@/content/site";

type Props = Omit<ComponentProps<typeof Image>, "alt" | "src" | "width" | "height"> & {
  image: PixelImageData;
  /** Kosongkan untuk ilustrasi dekoratif. */
  alt?: string;
};

/**
 * Gambar pixel art. Tidak lewat Image Optimization karena resampling membuat
 * tepi piksel blur; file PNG-nya sudah kecil. Default: dekoratif & absolute.
 */
export function PixelImage({ image, alt = "", className = "", loading = "eager", ...rest }: Props) {
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      unoptimized
      loading={loading}
      draggable={false}
      className={`pixelated pointer-events-none select-none ${className}`}
      {...rest}
    />
  );
}

/** Dekorasi yang diposisikan absolute di dalam section. */
export function Deco({ className = "", ...rest }: Props) {
  return <PixelImage className={`absolute ${className}`} {...rest} />;
}
