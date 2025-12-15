
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Icons, IconName } from './icons';
import { Separator } from './ui/separator';

export function DiscographySection() {
    const albumImage = getPlaceholderImage('album-1');
    const streamingPlatforms = artistData.streamingPlatforms.filter(p => 
        ['Spotify', 'Apple Music', 'YouTube'].includes(p.name)
    );
    const socialPlatforms = artistData.socialMedia.filter(p =>
        ['X', 'Facebook', 'Instagram', 'Tiktok'].includes(p.name)
    );

    return (
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden py-16 md:py-24">
             <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto bg-card/50 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-border/50"
                >
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        {/* Album Art */}
                        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                           {albumImage && (
                             <Image
                                src={albumImage.imageUrl}
                                alt={albumImage.description}
                                data-ai-hint={albumImage.imageHint}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                             />
                           )}
                        </div>

                        {/* Content */}
                        <div className="text-center md:text-left space-y-6">
                            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                Beauty for Ashes
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                Stream the album now on your favorite platform.
                            </p>

                            <div className="flex justify-center md:justify-start items-center gap-6 pt-4">
                                {streamingPlatforms.map((platform) => {
                                    const Icon = Icons[platform.icon as IconName];
                                    return (
                                        <a
                                            key={platform.name}
                                            href={platform.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="transform transition-transform hover:scale-110"
                                            aria-label={`Listen on ${platform.name}`}
                                        >
                                            <Icon className="h-10 text-foreground" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    
                    <Separator className="my-12 bg-border/50" />

                    <div className="text-center space-y-6">
                        <p className="text-lg text-muted-foreground">
                            Click to Follow Eva Nyangasi and interact on...
                        </p>
                        <div className="flex justify-center items-center gap-6 pt-2">
                            {socialPlatforms.map((platform) => {
                                const Icon = Icons[platform.icon as IconName];
                                return (
                                    <a
                                        key={platform.name}
                                        href={platform.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="transform transition-transform hover:scale-110"
                                        aria-label={`Follow on ${platform.name}`}
                                    >
                                        <Icon className="h-10 text-foreground" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
