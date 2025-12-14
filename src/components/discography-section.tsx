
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
};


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
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex justify-center items-center gap-4 mb-8 bg-primary/90 p-4 rounded-2xl"
                            >
                                {artistData.streamingPlatforms.map(platform => {
                                    const Icon = Icons[platform.icon as IconName];
                                    return (
                                        <motion.a 
                                            href={platform.url} 
                                            key={platform.name} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            variants={iconVariants}
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="transition-transform"
                                        >
                                            <Icon className="w-auto h-8 object-contain text-foreground/80 transition-colors hover:text-foreground" />
                                            <span className="sr-only">{platform.name}</span>
                                        </motion.a>
                                    );
                                })}
                            </motion.div>
                        </div>
                    </motion.div>
                )}


                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative max-w-2xl mx-auto mt-20"
                >
                    <div className="absolute -inset-2 bg-gradient-to-r from-accent to-primary rounded-full blur-2xl opacity-20" />

                    <div className="relative bg-card/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-border/50 text-center">
                        <h3 className="text-2xl font-bold font-headline text-foreground mb-2">
                            Follow My Journey
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Stay connected for updates and inspiration.
                        </p>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex flex-wrap justify-center items-center gap-4 mb-8"
                        >
                            {artistData.socialMedia.map((social) => {
                                const Icon = Icons[social.icon as IconName];
                                return (
                                    <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Follow on ${social.name}`}
                                    variants={iconVariants}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-3 bg-primary/90 rounded-full hover:bg-primary transition-colors"
                                    >
                                    <Icon className="w-auto h-6 object-contain text-white transition-colors" />
                                    </motion.a>
                                );
                            })}
                        </motion.div>

                        <Button asChild size="lg" className="rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:shadow-accent/20 transition-all hover:scale-105 group bg-gradient-to-r from-primary to-purple-800 hover:from-primary/90 hover:to-purple-700 text-primary-foreground">
                            <Link href={artistData.fanEngagement.url} target="_blank" rel="noopener noreferrer">
                                <Users className="w-5 h-5 mr-3 transition-transform group-hover:rotate-[-10deg]" />
                                Be Part of Eva’s Journey
                                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
