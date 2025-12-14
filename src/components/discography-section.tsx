
"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { artistData } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Users } from 'lucide-react';
import { Icons, IconName } from './icons';

export function DiscographySection() {
    const sophomoreAlbum = artistData.discography.find(album => album.title === 'Beauty for Ashes');
    const albumImage = sophomoreAlbum ? getPlaceholderImage(sophomoreAlbum.id) : null;

    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-150, 150], [10, -10]);
    const rotateY = useTransform(x, [-150, 150], [-10, 10]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        x.set(e.clientX - (rect.left + rect.width / 2));
        y.set(e.clientY - (rect.top + rect.height / 2));
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden">
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10 py-16 md:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
                        Music &amp; Connection
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Listen to Eva's sophomore album titled <span className="font-semibold text-foreground">Beauty for Ashes</span>, a collection of worship and testimony.
                    </p>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6" />
                </motion.div>

                {sophomoreAlbum && albumImage && (
                    <motion.div
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{ rotateX, rotateY, perspective: 1000 }}
                        className="max-w-4xl mx-auto bg-card/80 backdrop-blur-md rounded-3xl border border-border/50 shadow-xl overflow-hidden md:flex items-center group"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="md:w-1/2 aspect-square relative transition-transform duration-500 transform-gpu group-hover:scale-105">
                            <Image
                                src={albumImage.imageUrl}
                                alt={albumImage.description}
                                data-ai-hint={albumImage.imageHint}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent transition-opacity duration-500 opacity-50 group-hover:opacity-0" />
                        </div>
                        <div className="md:w-1/2 p-8 md:p-12 text-center flex flex-col justify-center">
                            <h3 className="font-headline text-3xl font-bold text-primary">{sophomoreAlbum.title}</h3>
                            <p className="text-muted-foreground mt-1 mb-6">{sophomoreAlbum.year}</p>
                            <h4 className="font-semibold text-lg mb-4 text-foreground/80">Stream the Album</h4>
                            <div className="flex justify-center items-center gap-4 mb-8">
                                {artistData.streamingPlatforms.map(platform => {
                                    const Icon = Icons[platform.icon as IconName];
                                    return (
                                        <motion.a 
                                            href={platform.url} 
                                            key={platform.name} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            <Icon className="w-auto h-8 object-contain text-foreground/80 transition-colors hover:text-foreground" />
                                            <span className="sr-only">{platform.name}</span>
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}


                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-12 mt-16"
                >
                    <div>
                        <h3 className="text-2xl font-bold font-headline text-foreground text-center mb-8">
                            Follow My Journey
                        </h3>
                        <div className="flex flex-wrap justify-center items-center gap-6">
                            {artistData.socialMedia.map((social, idx) => {
                            const Icon = Icons[social.icon as IconName];
                            return (
                                <motion.a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Follow on ${social.name}`}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                whileHover={{ scale: 1.1, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                >
                                <Icon className="w-auto h-8 object-contain text-foreground/80 transition-colors hover:text-foreground" />
                                </motion.a>
                            );
                            })}
                        </div>
                    </div>

                    <div className="text-center">
                        <Button asChild size="lg" variant="outline" className="rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:shadow-accent/20 transition-all hover:scale-105 border-border hover:border-accent group hover:bg-accent hover:text-accent-foreground">
                            <Link href={artistData.fanEngagement.url} target="_blank" rel="noopener noreferrer">
                                <Users className="w-5 h-5 mr-3 transition-colors text-primary group-hover:text-accent-foreground" />
                                Be Part of Eva’s Journey
                            </Link>
                        </Button>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}
