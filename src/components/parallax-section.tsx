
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
  const y = useTransform(scrollYProgress, [0, 1], ["-100px", "100px"]);

  if (!image) return null;

  return (
    <section 
      ref={containerRef}
      className="relative w-full overflow-hidden"
      aria-label={image.description}
    >
      <motion.div style={{ y }} className="relative">
        <Image
          src={image.imageUrl}
          alt={image.description}
          data-ai-hint={image.imageHint}
          width={1920}
          height={1080}
          className="w-full h-auto"
          sizes="100vw"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </motion.div>
    </section>
  );
}
