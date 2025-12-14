
"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';

type ParallaxSectionProps = {
  imageId: string;
};

export function ParallaxSection({ imageId }: ParallaxSectionProps) {
  const image = getPlaceholderImage(imageId);
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  if (!image) return null;

  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <div ref={ref} className="relative h-full">
        <motion.div style={{ y }} className="absolute inset-0">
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
        </motion.div>
      </div>
       <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
       <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-transparent" />
    </section>
  );
}
