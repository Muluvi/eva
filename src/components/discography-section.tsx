
"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { artistData } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Users, ArrowRight } from 'lucide-react';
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
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden py-16 md:py-24">
             <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10 space-y-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
                        Music &amp; Connection
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Listen to Eva's sophomore album, <span className="font-semibold text-foreground">Beauty for Ashes</span>, and connect on social media.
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
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <motion.div 
                            className="md:w-1/2 aspect-square relative transition-transform duration-500 transform-gpu group-hover:scale-105"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <Image
                                src={albumImage.imageUrl}
                                alt={albumImage.description}
                                data-ai-hint={albumImage.imageHint}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent transition-opacity duration-500 opacity-50 group-hover:opacity-0" />
                        </motion.div>
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="md:w-1/2 p-8 md:p-12 text-center flex flex-col justify-center items-center">
                            <h3 className="font-headline text-3xl font-bold text-primary">{sophomoreAlbum.title}</h3>
                            <p className="text-muted-foreground mt-1 mb-6">{sophomoreAlbum.year}</p>
                            <Button asChild size="lg" className="rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all hover:scale-105 group bg-primary text-primary-foreground h-14 px-10">
                                <a href={artistData.fanEngagement.url} target="_blank" rel="noopener noreferrer">
                                   <span>Stream 'Beauty for Ashes'</span>
                                   <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                                </a>
                           </Button>
                           <div className="mt-6 flex justify-center items-center gap-6">
                                {artistData.streamingPlatforms.map((item, index) => {
                                    const Icon = Icons[item.icon as IconName];
                                    return (
                                        <motion.a
                                            key={item.name}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={item.name}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            className="text-foreground/80 hover:text-primary"
                                        >
                                            <Icon className="h-8 w-auto object-contain" />
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative max-w-2xl mx-auto"
                >
                    <div className="absolute -inset-2 bg-gradient-to-r from-accent to-primary rounded-full blur-2xl opacity-20" />

                    <div className="relative bg-card/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-border/50 text-center">
                        <h3 className="text-2xl font-bold font-headline text-foreground mb-2">
                            Be Part of the Journey
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Join the community and follow on social media for updates and inspiration.
                        </p>
                        <Button asChild size="lg" className="rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all hover:scale-105 group bg-primary text-primary-foreground">
                            <Link href={artistData.fanEngagement.url} target="_blank" rel="noopener noreferrer">
                                <Users className="w-5 h-5 mr-3 transition-transform group-hover:rotate-[-10deg]" />
                                Join Eva's Community
                                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                        
                        <div className="mt-8 flex justify-center items-center gap-6">
                            {artistData.socialMedia.map((item, index) => {
                                const Icon = Icons[item.icon as IconName];
                                return (
                                    <motion.a
                                        key={item.name}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        className="text-foreground/80 hover:text-primary"
                                    >
                                        <Icon className="h-10 w-auto object-contain" />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
