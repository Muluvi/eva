
"use client";

import { motion } from 'framer-motion';
import { ScrollingLogos } from './scrolling-logos';

const featuredOn = [
    {
        name: 'Family Radio',
        url: '#', // Placeholder URL
        icon: 'FamilyRadio'
    },
    {
        name: 'Truth FM',
        url: '#', // Placeholder URL
        icon: 'TruthFM'
    },
    {
        name: 'Capital FM',
        url: '#',
        icon: 'CapitalFM'
    },
    {
        name: 'KBC',
        url: '#',
        icon: 'KBC'
    },
    {
        name: 'NTV',
        url: '#',
        icon: 'NTV'
    }
]

export function MediaFeaturesSection() {
    return (
        <section id="media-features" className="bg-background relative py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="text-center mb-10 md:mb-12"
                >
                    <h2 className="font-headline text-3xl sm:text-5xl font-bold text-primary mb-4">
                        Media Features
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                        Eva's music and ministry have been featured on:
                    </p>
                    <div className="w-24 h-1 bg-primary mx-auto mt-6" />
                </motion.div>
            </div>
            
            <ScrollingLogos items={featuredOn} size="small" />
        </section>
    );
}
