
"use client";

import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

type ParallaxSectionProps = {
  imageId: string;
};

export function ParallaxSection({ imageId }: ParallaxSectionProps) {
  const image = getPlaceholderImage(imageId);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  if (!image) return null;

  return (
    <section 
      ref={containerRef}
      className="bg-background py-12 md:py-20"
      aria-label={image.description}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative h-[60vh] md:h-[80vh] rounded-3xl overflow-hidden shadow-2xl shadow-accent/20 border-4 border-card/60 bg-black">
          <motion.div className="absolute inset-0" style={{ y }}>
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
             <div className="absolute inset-0 shadow-inner-strong" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
