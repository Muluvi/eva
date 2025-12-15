
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import { ScrollingLogos } from './scrolling-logos';

export function DiscographySection() {
    return (
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden py-16 md:py-24">
             <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10 space-y-16">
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
                        Listen to Eva's music on your favorite platform and connect on social media.
                    </p>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-12"
                >
                    <div>
                        <h3 className="text-2xl font-bold font-headline text-center text-foreground mb-2">
                            Listen Now
                        </h3>
                        <ScrollingLogos items={artistData.streamingPlatforms} />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold font-headline text-center text-foreground mb-2">
                            Join the Community
                        </h3>
                        <ScrollingLogos items={artistData.socialMedia} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
