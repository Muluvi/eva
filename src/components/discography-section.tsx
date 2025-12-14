
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { artistData } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Users } from 'lucide-react';
import { Icons, IconName } from './icons';

export function DiscographySection() {
    const sophomoreAlbum = artistData.discography.find(album => album.title === 'Beauty for Ashes');
    const albumImage = sophomoreAlbum ? getPlaceholderImage(sophomoreAlbum.id) : null;

    return (
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden">
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10 py-12 md:py-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
                        Music &amp; Connection
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Listen to Eva's sophomore album titled <span className="font-semibold text-foreground">Beauty for Ashes</span>, a collection of worship and testimony.
                    </p>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6" />
                </motion.div>

                {sophomoreAlbum && albumImage && (
                    <motion.div 
                        className="max-w-4xl mx-auto bg-card/80 backdrop-blur-md rounded-3xl border border-border/50 shadow-xl overflow-hidden md:flex items-center"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="md:w-1/2 aspect-square relative">
                            <Image
                                src={albumImage.imageUrl}
                                alt={albumImage.description}
                                data-ai-hint={albumImage.imageHint}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                        <div className="md:w-1/2 p-8 text-center">
                            <h3 className="font-headline text-3xl font-bold text-primary">{sophomoreAlbum.title}</h3>
                            <p className="text-muted-foreground mt-1 mb-6">{sophomoreAlbum.year}</p>
                            <h4 className="font-semibold text-lg mb-4">Stream the Album</h4>
                            <div className="flex justify-center gap-4 mb-8">
                                {artistData.streamingPlatforms.map(platform => {
                                    const Icon = Icons[platform.icon as IconName];
                                    return (
                                        <Link href={platform.url} key={platform.name} target="_blank" rel="noopener noreferrer">
                                            <Button variant="outline" size="icon" className="h-14 w-14 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors group border-border/50 hover:border-accent shadow-lg hover:shadow-xl hover:shadow-accent/20">
                                                <Icon className="w-7 h-7 text-foreground group-hover:text-accent-foreground transition-colors" />
                                                <span className="sr-only">{platform.name}</span>
                                            </Button>
                                        </Link>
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
                        <div className="flex flex-wrap justify-center gap-6">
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
                                className="group relative p-4 bg-gradient-to-br from-card to-secondary/50 rounded-full border border-border/50 hover:border-accent transition-all shadow-lg hover:shadow-xl hover:shadow-accent/20 h-20 w-20 flex items-center justify-center"
                                >
                                <Icon className={`w-10 h-10 text-foreground/80 group-hover:text-accent transition-colors ${social.icon === 'Tiktok' ? 'text-foreground/80' : ''}`} />

                                <div className="absolute inset-0 bg-accent/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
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
