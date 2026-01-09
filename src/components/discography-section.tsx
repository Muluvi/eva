
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ScrollingLogos } from './scrolling-logos';

export function DiscographySection() {
    const album = artistData.discography[0];
    const albumImage = getPlaceholderImage(album.coverArtId);
    const streamingPlatforms = artistData.streamingPlatforms;

    return (
        <section id="sophomore-album" className="bg-background relative overflow-hidden py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <div className="text-center md:text-left md:order-2">
                            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                {album.title} ({album.year})
                            </h2>
                            <p className="text-base md:text-lg text-muted-foreground mt-4 max-w-md mx-auto md:mx-0">
                                {album.description}
                            </p>
                        </div>
                        
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8 }}
                            className="w-full md:order-1"
                        >
                          {albumImage && (
                            <Image
                                src={albumImage.imageUrl}
                                alt={album.title}
                                data-ai-hint={albumImage.imageHint}
                                width={500}
                                height={500}
                                quality={100}
                                className="rounded-xl shadow-2xl shadow-primary/10 border border-border aspect-square object-cover w-full"
                            />
                          )}
                        </motion.div>

                        <div className="md:col-span-2 md:order-3">
                            <div className="mt-4 md:mt-8">
                                <p className="text-sm text-muted-foreground mb-4 text-center">
                                    Stream now:
                                </p>
                                <ScrollingLogos items={streamingPlatforms} />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
