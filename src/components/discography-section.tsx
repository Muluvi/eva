
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export function DiscographySection() {
    const album = artistData.discography[0];
    const albumImage = getPlaceholderImage(album.coverArtId);
    const evaImage = getPlaceholderImage('eva-7');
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
                    {evaImage && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="mb-12"
                        >
                            <Image
                                src={evaImage.imageUrl}
                                alt={evaImage.description}
                                data-ai-hint={evaImage.imageHint}
                                width={1200}
                                height={800}
                                quality={100}
                                className="rounded-xl shadow-2xl shadow-primary/10 border border-border aspect-[3/2] object-cover w-full"
                            />
                        </motion.div>
                    )}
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
                                quality={100}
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
                            
                            <div className="mt-8">
                                <p className="text-sm text-muted-foreground mb-4 text-center md:text-left">
                                    Stream now:
                                </p>
                                <Carousel
                                    opts={{
                                        align: "start",
                                        loop: true,
                                    }}
                                    plugins={[
                                        Autoplay({
                                          delay: 2000,
                                          stopOnInteraction: false,
                                        }),
                                    ]}
                                    className="w-full max-w-sm mx-auto md:mx-0"
                                >
                                    <CarouselContent>
                                        {streamingPlatforms.map((platform) => {
                                            const Icon = Icons[platform.icon as IconName];
                                            return (
                                                <CarouselItem key={platform.name} className="basis-1/2 md:basis-1/3 flex justify-center">
                                                    <a
                                                        href={platform.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="transform transition-transform"
                                                        aria-label={`Listen on ${platform.name}`}
                                                    >
                                                        <Icon className="h-10 text-foreground drop-shadow-lg" />
                                                    </a>
                                                </CarouselItem>
                                            );
                                        })}
                                    </CarouselContent>
                                </Carousel>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
