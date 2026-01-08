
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
      className="relative h-screen md:h-[60vh] w-full overflow-hidden"
      aria-label={image.description}
    >
      <div className="absolute inset-0">
        <Image
          src={image.imageUrl}
          alt={image.description}
          data-ai-hint={image.imageHint}
          fill
          className="object-cover w-full h-full"
          sizes="100vw"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50" />
      </div>
    </section>
  );
}
