
"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useRef } from 'react';

type ParallaxImageSectionProps = {
    imageId: string;
};

export function ParallaxImageSection({ imageId }: ParallaxImageSectionProps) {
    const image = getPlaceholderImage(imageId);
    const containerRef = useRef<HTMLDivElement>(null);
    
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

    if (!image) return null;

    return (
        <section ref={containerRef} className="relative h-96 md:h-[500px] overflow-hidden">
            <div className="absolute inset-0">
                <motion.div style={{ y }} className="relative h-full w-full">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        data-ai-hint={image.imageHint}
                        fill
                        className="object-cover"
                        sizes="100vw"
                        quality={80}
                    />
                </motion.div>
            </div>
             <div className="absolute inset-0 bg-black/30" />
        </section>
    );
}
