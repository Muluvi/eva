"use client";

import React from 'react';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

export function BiographySection() {
    const bioImage = getPlaceholderImage('bio-pic');

    return (
        <section id="biography" className="py-20 lg:py-32 bg-secondary/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-5 gap-12 items-center">
                    <motion.div 
                        className="md:col-span-2"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        {bioImage && (
                            <div className="relative aspect-[3/4] rounded-lg shadow-2xl overflow-hidden group">
                                <Image
                                    src={bioImage.imageUrl}
                                    alt={bioImage.description}
                                    data-ai-hint={bioImage.imageHint}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>
                        )}
                    </motion.div>
                    <motion.div 
                        className="md:col-span-3"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">About Eva</h2>
                        <div className="space-y-4 text-foreground/80 leading-relaxed text-base">
                            <p>
                                Eva Nyangasi is a profoundly anointed gospel singer, songwriter, and worship leader whose music resonates with the spirit of praise and worship. Hailing from a deep-rooted Christian family, Eva's musical journey began at a tender age in her local church choir. It was there that her unique vocal gift was discovered and nurtured, setting her on a path to touch lives through her ministry.
                            </p>
                            <p>
                                With a voice that is both powerful and soothing, Eva has a remarkable ability to lead congregations into a deep, intimate experience with God. Her lyrics are drawn from scriptural truths and personal testimonies, creating songs that are not only melodious but also rich in meaning and spiritual depth.
                            </p>
                            <p>
                                Over the years, Eva has released several critically acclaimed albums and singles, earning her a dedicated following across the globe. Her commitment to her calling is evident in every performance, whether in a small church gathering or on a grand international stage. Eva's mission is to spread the message of hope, love, and salvation through her music, inspiring believers and non-believers alike to seek a closer relationship with Jesus Christ.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
