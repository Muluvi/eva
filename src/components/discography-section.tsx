
"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ScrollingLogos } from './scrolling-logos';
import { useRef } from 'react';

export function DiscographySection() {
    const album = artistData.discography[0];
    const albumImage = getPlaceholderImage(album.coverArtId);
    const streamingPlatforms = artistData.streamingPlatforms;

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const rotateX = useTransform(scrollYProgress, [0, 1], [15, -15]);
    const rotateY = useTransform(scrollYProgress, [0, 1], [-15, 15]);

    return (
        <section ref={containerRef} id="sophomore-album" className="bg-background relative overflow-hidden py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <div className="flex flex-col items-center gap-8 md:gap-12">
                        <div>
                            <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary">
                                {album.title} ({album.year})
                            </h2>
                            <p className="text-base md:text-lg text-muted-foreground mt-4 max-w-xl mx-auto">
                                {album.description}
                            </p>
                        </div>
                        
                        <motion.div
                            style={{ rotateX, rotateY, perspective: '1000px' }}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                            className="w-full max-w-md group"
                        >
                          {albumImage && (
                            <div className="relative">
                                <Image
                                    src={albumImage.imageUrl}
                                    alt={album.title}
                                    data-ai-hint={albumImage.imageHint}
                                    width={500}
                                    height={500}
                                    quality={100}
                                    className="rounded-xl shadow-2xl shadow-primary/10 border border-border aspect-square object-cover w-full"
                                />
                                <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                          )}
                        </motion.div>

                        <div className="w-full">
                            <div className="mt-4 md:mt-8">
                                <p className="text-sm text-muted-foreground mb-4 text-center">
                                    Stream now:
                                </p>
                                <ScrollingLogos items={streamingPlatforms} size="small" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
