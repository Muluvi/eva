
"use client";

import { getPlaceholderImage } from '@/lib/placeholder-images';

type ParallaxSectionProps = {
  imageId: string;
};

export function ParallaxSection({ imageId }: ParallaxSectionProps) {
  const image = getPlaceholderImage(imageId);

  if (!image) return null;

  return (
    <section 
      className="relative h-[60vh] md:h-[70vh] overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${image.imageUrl})` }}
      aria-label={image.description}
    >
       <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
       <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-transparent" />
    </section>
  );
}
