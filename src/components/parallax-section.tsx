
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
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <div className="relative h-full">
        <div className="absolute inset-0">
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover"
            quality={100}
            sizes="100vw"
            priority
          />
        </div>
      </div>
       <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
       <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-transparent" />
    </section>
  );
}
