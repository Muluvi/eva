
"use client";

import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { Particles } from './particles';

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
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  if (!image) return null;

  return (
    <section 
      ref={containerRef}
      className="relative h-screen md:h-[90vh] w-full overflow-hidden"
      aria-label={image.description}
    >
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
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
        <Particles />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-background/30 md:to-background" />
    </section>
  );
}
