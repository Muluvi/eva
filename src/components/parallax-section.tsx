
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
      className="bg-background py-12"
      aria-label={image.description}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative h-[60vh] md:h-[80vh] rounded-3xl overflow-hidden shadow-2xl shadow-accent/20 border-4 border-card/60 bg-black">
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-contain"
            sizes="100vw"
            quality={100}
            priority
          />
        </div>
      </div>
    </section>
  );
}
