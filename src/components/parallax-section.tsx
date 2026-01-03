
"use client";

import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';

type ParallaxSectionProps = {
  imageId: string;
};

export function ParallaxSection({ imageId }: ParallaxSectionProps) {
  const image = getPlaceholderImage(imageId);

  if (!image) return null;

  return (
    <section 
      className="relative w-full aspect-video"
      aria-label={image.description}
    >
      <Image
        src={image.imageUrl}
        alt={image.description}
        data-ai-hint={image.imageHint}
        fill
        className="object-cover"
        sizes="100vw"
        quality={90}
        priority
      />
    </section>
  );
}
