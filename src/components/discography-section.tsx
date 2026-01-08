
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Music4 } from 'lucide-react';

export function DiscographySection() {
    const album = artistData.discography[0];
    const albumImage = getPlaceholderImage(album.coverArtId);
    const streamingPlatforms = artistData.streamingPlatforms.filter(p => 
        ['Spotify', 'Apple Music', 'YouTube'].includes(p.name)
    );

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
                          {albumImage && (
                            <Image
                                src={albumImage.imageUrl}
                                alt={album.title}
                                data-ai-hint={albumImage.imageHint}
                                width={500}
                                height={500}
                                className="rounded-xl shadow-2xl shadow-primary/10 border border-border aspect-square object-cover w-full"
                            />
                          )}
                        </motion.div>

                        <div className="text-center md:text-left">
                            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                {album.title} ({album.year})
                            </h2>
                            <p className="text-base md:text-lg text-muted-foreground mt-4">
                                {album.description}
                            </p>
                            
                            <div className="mt-6 text-left">
                                <h4 className="font-headline text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                                    <Music4 className="w-5 h-5 text-primary/80" />
                                    Tracklist
                                </h4>
                                <ol className="list-decimal list-inside text-muted-foreground space-y-1.5 columns-1 sm:columns-2">
                                    {album.tracklist.map((track, index) => (
                                        <li key={index}>{track}</li>
                                    ))}
                                </ol>
                            </div>

                            <div className="mt-8">
                                <p className="text-sm text-muted-foreground mb-3 text-center md:text-left">
                                    Stream now:
                                </p>
                                <div className="flex justify-center md:justify-start items-center gap-4 md:gap-6">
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
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
