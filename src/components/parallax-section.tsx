
"use client";

import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

type ParallaxSectionProps = {
  imageId: string;
};

export function ParallaxSection({ imageId }: ParallaxSectionProps) {
  const image = getPlaceholderImage(imageId);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  if (!image) return null;

  return (
    <section 
      ref={containerRef}
      className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden"
      aria-label={image.description}
    >
      <motion.div style={{ y, position: 'absolute', top: '-25%', left: 0, right: 0, height: '150%', width: '100%' }}>
        <Image
          src={image.imageUrl}
          alt={image.description}
          data-ai-hint={image.imageHint}
          fill
          className="object-cover w-full h-full"
          sizes="100vw"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/80" />
      </motion.div>
    </section>
  );
}
