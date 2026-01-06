
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Icons, IconName } from './icons';
import React from 'react';
import Link from 'next/link';
import { Pointer } from 'lucide-react';
import { ScrollingLogos } from './scrolling-logos';

export function DiscographySection() {
    const streamingPlatforms = artistData.streamingPlatforms.filter(p => 
        ['Spotify', 'Apple Music', 'YouTube'].includes(p.name)
    );
    const socialPlatforms = artistData.socialMedia;

    return (
        <section id="sophomore-album" className="bg-background relative overflow-hidden py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8 }}
                            className="w-full"
                        >
                            <iframe
                                src="https://open.spotify.com/embed/album/3a1I4m5zJbA3a8TJp7T3aV?utm_source=generator&theme=0"
                                width="100%"
                                height="450"
                                frameBorder="0"
                                allowFullScreen
                                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                loading="lazy"
                                className="rounded-xl shadow-2xl shadow-primary/10 border border-border"
                            ></iframe>
                        </motion.div>

                        <div className="text-center md:text-left">
                            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                Beauty for Ashes
                            </h2>
                            <p className="text-base md:text-lg text-muted-foreground mt-2">
                                Stream the album now on your favorite platform.
                            </p>

                            <div className="flex justify-center md:justify-start items-center gap-4 md:gap-6 pt-4">
                                {streamingPlatforms.map((platform) => {
                                    const Icon = Icons[platform.icon as IconName];
                                    return (
                                        <motion.a
                                            key={platform.name}
                                            href={platform.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.2, y: -5, transition: { type: 'spring', stiffness: 300 } }}
                                            whileTap={{ scale: 0.95 }}
                                            className="transform transition-transform"
                                            aria-label={`Listen on ${platform.name}`}
                                        >
                                            <Icon className="h-8 md:h-10 text-foreground drop-shadow-lg hover:drop-shadow-[0_0_8px_hsl(var(--primary))]" />
                                        </motion.a>
                                    );
                                })}
                            </div>

                            <div className="text-center md:text-left space-y-2 mt-10">
                                <p className="text-base text-muted-foreground">
                                    Click to Follow Eva Nyangasi and interact on...
                                </p>
                                <ScrollingLogos items={socialPlatforms} />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
