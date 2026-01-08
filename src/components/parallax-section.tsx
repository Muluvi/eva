
"use client";

import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

type ParallaxSectionProps = {
  imageId: string;
};

export function ParallaxSection({ imageId }: ParallaxSectionProps) {
  const image = getPlaceholderImage(imageId);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  if (!image) return null;

  return (
    <section 
      ref={containerRef}
      className="relative h-screen md:h-[60vh] w-full overflow-hidden"
      aria-label={image.description}
    >
        <motion.div style={{ y }} className="absolute inset-0 z-0">
            <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover w-full h-full"
            sizes="100vw"
            quality={100}
            />
        </motion.div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background/70 via-transparent to-background/70" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
    </section>
  );
}
